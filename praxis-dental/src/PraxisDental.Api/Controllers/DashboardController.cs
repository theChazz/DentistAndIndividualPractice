using System.Globalization;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisDental.Api.Dtos;
using PraxisDental.Api.Services;
using PraxisDental.Data;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Controllers;

/// <summary>
/// Front-desk home-screen aggregate. Computed from real seeded data where possible; the load-shedding
/// banner and WhatsApp inbox are seeded demo values (no entities exist for them).
/// </summary>
[ApiController]
[Authorize(Policy = "area:dashboard")]
[Route("api/v1/dashboard")]
public class DashboardController : ControllerBase
{
    /// <summary>Statuses that count as "showed up" for the live queue.</summary>
    private static readonly AppointmentStatus[] QueueStatuses =
    {
        AppointmentStatus.InProgress, AppointmentStatus.Arrived,
        AppointmentStatus.Confirmed, AppointmentStatus.Booked
    };

    private readonly PraxisDentalDbContext _db;
    public DashboardController(PraxisDentalDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<DashboardResponse>> Get([FromQuery] DateOnly? date)
    {
        // Default to the fixed demo date so the seeded practice always lights up.
        var day = date ?? SeedData.DemoDate;
        var dayStart = new DateTime(day.Year, day.Month, day.Day, 0, 0, 0, DateTimeKind.Utc);
        var dayEnd = dayStart.AddDays(1);
        var prevStart = dayStart.AddDays(-1);

        // ---- Today's appointments (+ yesterday for the delta) ----
        var todays = await _db.Appointments
            .Include(a => a.Patient).ThenInclude(p => p!.MedicalAidMemberships)
            .Include(a => a.Provider)
            .Include(a => a.AppointmentType)
            .Where(a => a.StartUtc >= dayStart && a.StartUtc < dayEnd)
            .OrderBy(a => a.StartUtc)
            .ToListAsync();

        var yesterdays = await _db.Appointments
            .Where(a => a.StartUtc >= prevStart && a.StartUtc < dayStart)
            .ToListAsync();

        var walkIns = todays.Count(a => a.Notes is not null && a.Notes.Contains("[WalkIn]"));

        var liveQueue = todays
            .Where(a => QueueStatuses.Contains(a.Status))
            .Select(BuildQueueItem)
            .ToList();

        // ---- No-show rate (today vs yesterday) ----
        var noShowToday = Rate(todays.Count(a => a.Status == AppointmentStatus.NoShow), todays.Count);
        var noShowYesterday = Rate(yesterdays.Count(a => a.Status == AppointmentStatus.NoShow), yesterdays.Count);

        // ---- Revenue today (confirmed payments), split cash-rail vs medical-aid (EFT remittance) ----
        var paymentsToday = await _db.Payments
            .Where(p => p.State == PaymentState.Confirmed
                        && p.ConfirmedUtc != null
                        && p.ConfirmedUtc >= dayStart && p.ConfirmedUtc < dayEnd)
            .ToListAsync();
        var paymentsYesterday = await _db.Payments
            .Where(p => p.State == PaymentState.Confirmed
                        && p.ConfirmedUtc != null
                        && p.ConfirmedUtc >= prevStart && p.ConfirmedUtc < dayStart)
            .ToListAsync();

        var medicalAidToday = paymentsToday.Where(IsMedicalAid).Sum(p => p.AmountCents);
        var cashToday = paymentsToday.Where(p => !IsMedicalAid(p)).Sum(p => p.AmountCents);
        var totalToday = medicalAidToday + cashToday;
        var totalYesterday = paymentsYesterday.Sum(p => p.AmountCents);
        var revenueDeltaPct = totalYesterday == 0
            ? (totalToday > 0 ? 100.0 : 0.0)
            : Math.Round((totalToday - totalYesterday) * 100.0 / totalYesterday, 1);

        // ---- Outstanding claims / invoices ----
        var openStatuses = new[] { InvoiceStatus.Issued, InvoiceStatus.PartiallyPaid, InvoiceStatus.Overdue };
        var openInvoices = await _db.Invoices
            .Include(i => i.Patient)
            .Where(i => openStatuses.Contains(i.Status))
            .ToListAsync();

        // Outstanding = remaining balance (total minus confirmed payments) per open invoice.
        var paidByInvoice = (await _db.Payments
                .Where(p => p.State == PaymentState.Confirmed)
                .GroupBy(p => p.InvoiceId)
                .Select(g => new { g.Key, Paid = g.Sum(x => x.AmountCents) })
                .ToListAsync())
            .ToDictionary(x => x.Key, x => x.Paid);

        long outstandingTotal = 0;
        foreach (var inv in openInvoices)
        {
            paidByInvoice.TryGetValue(inv.Id, out var paid);
            outstandingTotal += Math.Max(0, inv.TotalCents - paid);
        }

        var shortPaidCount = await _db.Claims.CountAsync(c => c.Status == ClaimStatus.ShortPaid);

        // ---- Needs attention: short-paid claims, overdue invoices, recalls due ----
        var needsAttention = new List<AttentionItemDto>();

        var shortPaidClaims = await _db.Claims
            .Include(c => c.Patient)
            .Include(c => c.Lines)
            .Where(c => c.Status == ClaimStatus.ShortPaid)
            .ToListAsync();
        foreach (var c in shortPaidClaims)
        {
            var shortfall = c.Lines.Sum(l => l.ClaimedCents - l.PaidCents);
            needsAttention.Add(new AttentionItemDto(
                "ShortPaidClaim",
                $"{Name(c.Patient)} - short-paid {Rand(shortfall)}",
                c.SchemeReasonCodes ?? "Scheme short-paid the claim."));
        }

        foreach (var inv in openInvoices.Where(i => i.Status == InvoiceStatus.Overdue))
        {
            paidByInvoice.TryGetValue(inv.Id, out var paid);
            var owed = Math.Max(0, inv.TotalCents - paid);
            var days = (int)(dayStart - inv.IssuedUtc.Date).TotalDays;
            needsAttention.Add(new AttentionItemDto(
                "OverdueInvoice",
                $"{Name(inv.Patient)} - {inv.InvoiceNumber} overdue {Rand(owed)}",
                $"Issued {inv.IssuedUtc:dd MMM}, {days} days outstanding."));
        }

        // ---- Recalls due (patients whose last consult is older than 6 months) ----
        var recallCutoff = dayStart.AddMonths(-6);
        var recallPatients = await _db.Patients
            .Where(p => p.LastConsultUtc != null && p.LastConsultUtc < recallCutoff)
            .OrderBy(p => p.LastConsultUtc)
            .ToListAsync();
        var recallsDue = recallPatients.Count;
        foreach (var p in recallPatients.Take(3))
        {
            needsAttention.Add(new AttentionItemDto(
                "RecallDue",
                $"{Name(p)} - 6-month recall due",
                $"Last seen {p.LastConsultUtc:dd MMM yyyy}. Send a WhatsApp reminder."));
        }

        // ---- Greeting (resolve the signed-in user's display name; fall back to first name of email) ----
        var email = User.FindFirst(System.Security.Claims.ClaimTypes.Email)?.Value
                    ?? User.Identity?.Name;
        var greeting = "there";
        if (!string.IsNullOrWhiteSpace(email))
        {
            var user = await _db.AppUsers.FirstOrDefaultAsync(u => u.Email == email);
            greeting = !string.IsNullOrWhiteSpace(user?.DisplayName)
                ? user!.DisplayName!
                : email.Split('@')[0];
        }

        var whatsapp = SeedData.WhatsappInbox
            .Select(w => new WhatsappItemDto(w.PatientName, Initials(w.PatientName), w.LastMessage, w.Unread))
            .ToList();

        var ls = SeedData.LoadShedding;
        var loadShedding = ls.Active
            ? new LoadSheddingDto(ls.Active, ls.Stage, ls.Window, ls.Message)
            : null;

        var response = new DashboardResponse(
            GreetingName: greeting,
            PracticeName: SeedData.PracticeName,
            Branch: SeedData.Branch,
            DateLabel: day.ToDateTime(TimeOnly.MinValue).ToString("dddd, d MMMM", CultureInfo.InvariantCulture),
            LoadShedding: loadShedding,
            Kpis: new KpisDto(
                new TodaysAppointmentsDto(todays.Count, todays.Count - yesterdays.Count, walkIns),
                new RevenueTodayDto(totalToday, cashToday, medicalAidToday, revenueDeltaPct),
                new OutstandingClaimsDto(outstandingTotal, openInvoices.Count, shortPaidCount),
                new NoShowRateDto(noShowToday, Math.Round(noShowToday - noShowYesterday, 1))),
            LiveQueue: liveQueue,
            NeedsAttention: needsAttention,
            WhatsappInbox: whatsapp,
            RecallsDue: recallsDue);

        return Ok(response);
    }

    private static QueueItemDto BuildQueueItem(Appointment a)
    {
        var name = Name(a.Patient);
        var procedure = (a.Notes ?? a.AppointmentType?.Name ?? "Appointment").Replace("[WalkIn] ", "");
        var isWalkIn = a.Notes is not null && a.Notes.Contains("[WalkIn]");
        var payer = a.Patient?.MedicalAidMemberships.Any() == true ? "MedicalAid" : "Cash";
        var provider = a.Provider is null ? "" : $"Dr {a.Provider.LastName}";
        return new QueueItemDto(
            Time: a.StartUtc.ToString("HH:mm"),
            PatientName: name,
            Initials: Initials(name),
            Procedure: procedure,
            Provider: provider,
            Payer: payer,
            Status: MapStatus(a.Status, isWalkIn));
    }

    /// <summary>Maps the appointment lifecycle to the dashboard live-queue status vocabulary.</summary>
    private static string MapStatus(AppointmentStatus status, bool isWalkIn) => status switch
    {
        AppointmentStatus.InProgress => "InChair",
        AppointmentStatus.Arrived when isWalkIn => "WalkIn",
        AppointmentStatus.Arrived => "Arrived",
        AppointmentStatus.Confirmed when isWalkIn => "WalkIn",
        _ => "Confirmed"
    };

    /// <summary>EFT is the medical-aid remittance rail in the demo; all other rails are walk-in cash/card.</summary>
    private static bool IsMedicalAid(Payment p) => p.Method == PaymentMethod.EFT;

    private static double Rate(int part, int whole) =>
        whole == 0 ? 0.0 : Math.Round(part * 100.0 / whole, 1);

    private static string Name(Patient? p) => p is null ? "Unknown" : $"{p.FirstName} {p.LastName}";

    private static string Initials(string fullName)
    {
        var parts = fullName.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length == 0) return "?";
        if (parts.Length == 1) return parts[0][..1].ToUpperInvariant();
        return (parts[0][..1] + parts[^1][..1]).ToUpperInvariant();
    }

    private static string Rand(long cents) =>
        "R" + (cents / 100.0).ToString("N2", CultureInfo.InvariantCulture);
}
