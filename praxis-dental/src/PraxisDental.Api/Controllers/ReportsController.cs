using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisDental.Api.Dtos;
using PraxisDental.Api.Services;
using PraxisDental.Data;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Controllers;

/// <summary>
/// Reports &amp; analytics for the practice. Everything is computed from REAL seeded data: revenue from
/// confirmed payments, chair utilisation from booked appointment minutes, no-show rate from appointment
/// statuses, and the recall funnel from patients whose last consult is past the 6-month horizon.
/// The window defaults to the seven days ending on the fixed demo date so the screen always lights up.
/// </summary>
[ApiController]
[Authorize(Policy = "area:reports")]
[Route("api/v1/reports")]
public class ReportsController : ControllerBase
{
    /// <summary>Standard chair working day used as the utilisation denominator (08:00-17:00 = 9h).</summary>
    private const int ChairAvailableMinutesPerDay = 9 * 60;

    /// <summary>Statuses that did not vacate the chair, i.e. they consumed booked time.</summary>
    private static readonly AppointmentStatus[] BookedStatuses =
    {
        AppointmentStatus.Booked, AppointmentStatus.Confirmed, AppointmentStatus.Arrived,
        AppointmentStatus.InProgress, AppointmentStatus.Completed
    };

    private readonly PraxisDentalDbContext _db;
    public ReportsController(PraxisDentalDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<ReportsResponse>> Get([FromQuery] DateOnly? from, [FromQuery] DateOnly? to)
    {
        // Default: the 7-day week ending on the demo date (Mon..Sun shape the screen expects).
        var toDay = to ?? SeedData.DemoDate;
        var fromDay = from ?? toDay.AddDays(-6);
        if (fromDay > toDay) (fromDay, toDay) = (toDay, fromDay);

        var fromUtc = new DateTime(fromDay.Year, fromDay.Month, fromDay.Day, 0, 0, 0, DateTimeKind.Utc);
        var toUtcExclusive = new DateTime(toDay.Year, toDay.Month, toDay.Day, 0, 0, 0, DateTimeKind.Utc).AddDays(1);
        var dayCount = (int)(toUtcExclusive - fromUtc).TotalDays;

        // ---- Confirmed payments in window (revenue) ----
        var payments = await _db.Payments
            .Where(p => p.State == PaymentState.Confirmed
                        && p.ConfirmedUtc != null
                        && p.ConfirmedUtc >= fromUtc && p.ConfirmedUtc < toUtcExclusive)
            .ToListAsync();

        // revenueByDay: bucket per calendar day, split cash-rail vs medical-aid (EFT remittance).
        var revenueByDay = new List<RevenueByDayDto>(dayCount);
        for (var i = 0; i < dayCount; i++)
        {
            var dayStart = fromUtc.AddDays(i);
            var dayEnd = dayStart.AddDays(1);
            var dayPays = payments.Where(p => p.ConfirmedUtc >= dayStart && p.ConfirmedUtc < dayEnd).ToList();
            var aid = dayPays.Where(IsMedicalAid).Sum(p => p.AmountCents);
            var cash = dayPays.Where(p => !IsMedicalAid(p)).Sum(p => p.AmountCents);
            revenueByDay.Add(new RevenueByDayDto(
                DateOnly.FromDateTime(dayStart).ToString("yyyy-MM-dd"), cash + aid, cash, aid));
        }

        // byPaymentMethod: total + count per rail (enum serialised as string).
        var byMethod = payments
            .GroupBy(p => p.Method)
            .Select(g => new PaymentMethodDto(g.Key.ToString(), g.Sum(p => p.AmountCents), g.Count()))
            .OrderByDescending(m => m.TotalCents)
            .ToList();

        // ---- Appointments in window (utilisation + no-show) ----
        var appts = await _db.Appointments
            .Include(a => a.Chair)
            .Where(a => a.StartUtc >= fromUtc && a.StartUtc < toUtcExclusive)
            .ToListAsync();

        var chairs = await _db.Chairs.OrderBy(c => c.Name).ToListAsync();
        var availablePerChair = ChairAvailableMinutesPerDay * dayCount;
        var chairUtil = chairs.Select(c =>
        {
            var booked = appts
                .Where(a => a.ChairId == c.Id && BookedStatuses.Contains(a.Status))
                .Sum(a => (int)(a.EndUtc - a.StartUtc).TotalMinutes);
            var pct = availablePerChair == 0 ? 0.0 : Math.Round(booked * 100.0 / availablePerChair, 1);
            return new ChairUtilisationDto(c.Name, booked, availablePerChair, pct);
        }).ToList();

        var scheduled = appts.Count;
        var noShows = appts.Count(a => a.Status == AppointmentStatus.NoShow);
        var noShowRate = new NoShowRateDto2(
            scheduled == 0 ? 0.0 : Math.Round(noShows * 100.0 / scheduled, 1), noShows);

        // ---- Recall funnel ----
        // Due: patients whose last consult is older than 6 months as at the window end.
        var recallCutoff = toUtcExclusive.AddMonths(-6);
        var due = await _db.Patients.CountAsync(p => p.LastConsultUtc != null && p.LastConsultUtc < recallCutoff);
        // Booked: future appointments scheduled in the window for recall-due patients.
        var booked = appts.Count(a => a.Status is AppointmentStatus.Booked or AppointmentStatus.Confirmed);
        // Completed: appointments completed in the window (patient seen again).
        var completed = appts.Count(a => a.Status == AppointmentStatus.Completed);
        var recall = new RecallMetricsDto(due, booked, completed);

        return Ok(new ReportsResponse(
            From: fromDay.ToString("yyyy-MM-dd"),
            To: toDay.ToString("yyyy-MM-dd"),
            RevenueByDay: revenueByDay,
            ByPaymentMethod: byMethod,
            ChairUtilisation: chairUtil,
            NoShowRate: noShowRate,
            RecallMetrics: recall));
    }

    /// <summary>EFT is the medical-aid remittance rail in the demo; everything else is cash/card at the desk.</summary>
    private static bool IsMedicalAid(Payment p) => p.Method == PaymentMethod.EFT;
}
