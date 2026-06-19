using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisDental.Api.Dtos;
using PraxisDental.Api.Services;
using PraxisDental.Data;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Controllers;

[ApiController]
[Authorize(Policy = "area:diary")]
[Route("api/v1/appointments")]
public class AppointmentsController : ControllerBase
{
    /// <summary>Statuses that no longer occupy a slot, so they don't block a new booking.</summary>
    private static readonly AppointmentStatus[] FreeingStatuses =
        { AppointmentStatus.Cancelled, AppointmentStatus.NoShow };

    private const int DefaultRescheduleCap = 2;

    private readonly PraxisDentalDbContext _db;
    public AppointmentsController(PraxisDentalDbContext db) => _db = db;

    private string Actor => User.FindFirstValue(ClaimTypes.Email) ?? User.Identity?.Name ?? "unknown";

    /// <summary>List appointments, optionally filtered by day (UTC date) and/or provider.</summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<AppointmentResponse>>> List(
        [FromQuery] DateTime? date, [FromQuery] Guid? providerId, [FromQuery] Guid? chairId)
    {
        var q = _db.Appointments
            .Include(a => a.Patient)
            .Include(a => a.AppointmentType)
            .AsQueryable();
        if (date is { } d)
        {
            var start = d.Date;
            var end = start.AddDays(1);
            q = q.Where(a => a.StartUtc >= start && a.StartUtc < end);
        }
        if (providerId is { } pid) q = q.Where(a => a.ProviderId == pid);
        if (chairId is { } cid) q = q.Where(a => a.ChairId == cid);

        var list = await q.OrderBy(a => a.StartUtc).ToListAsync();
        return Ok(list.Select(AppointmentResponse.From));
    }

    /// <summary>
    /// Diary helper: find the next free slot for a provider that fits <paramref name="durationMinutes"/>.
    /// Walks the practice working day (08:00-17:00) in 15-minute steps from the search start, and for each
    /// candidate window picks the first chair with no overlapping provider/chair booking. Skips weekends.
    /// </summary>
    [HttpGet("next-available")]
    public async Task<ActionResult<NextAvailableResponse>> NextAvailable(
        [FromQuery] Guid providerId, [FromQuery] int durationMinutes = 30, [FromQuery] DateTime? from = null)
    {
        if (durationMinutes <= 0) durationMinutes = 30;
        if (!await _db.Providers.AnyAsync(p => p.Id == providerId))
            return BadRequest(new { message = "Provider not found." });

        var chairs = await _db.Chairs.OrderBy(c => c.Name).ToListAsync();
        if (chairs.Count == 0) return BadRequest(new { message = "No chairs configured." });

        // Default search start: the demo date at 08:00 UTC so the seeded diary is in play.
        var searchStart = from ?? new DateTime(
            SeedData.DemoDate.Year, SeedData.DemoDate.Month, SeedData.DemoDate.Day, 8, 0, 0, DateTimeKind.Utc);

        // Pull this provider's and all chairs' live bookings from the search start onward (14-day horizon).
        var horizonEnd = searchStart.AddDays(14);
        var live = await _db.Appointments
            .Where(a => !FreeingStatuses.Contains(a.Status)
                        && a.EndUtc > searchStart && a.StartUtc < horizonEnd
                        && (a.ProviderId == providerId || true))
            .Select(a => new { a.ProviderId, a.ChairId, a.StartUtc, a.EndUtc })
            .ToListAsync();

        const int dayOpenHour = 8, dayCloseHour = 17, stepMins = 15;

        // Begin at the first 15-min boundary at/after the search start.
        var cursor = RoundUpToStep(searchStart, stepMins);
        for (var i = 0; i < 14 * 24 * 60 / stepMins; i++, cursor = cursor.AddMinutes(stepMins))
        {
            // Stay within working hours, skip weekends.
            if (cursor.DayOfWeek is DayOfWeek.Saturday or DayOfWeek.Sunday) { continue; }
            if (cursor.Hour < dayOpenHour) { cursor = cursor.Date.AddHours(dayOpenHour).AddMinutes(-stepMins); continue; }

            var slotEnd = cursor.AddMinutes(durationMinutes);
            var dayClose = cursor.Date.AddHours(dayCloseHour);
            if (slotEnd > dayClose)
            {
                // Jump to opening of the next day.
                cursor = cursor.Date.AddDays(1).AddHours(dayOpenHour).AddMinutes(-stepMins);
                continue;
            }

            // Provider must be free for the whole window.
            var providerBusy = live.Any(a => a.ProviderId == providerId
                                             && a.StartUtc < slotEnd && cursor < a.EndUtc);
            if (providerBusy) continue;

            // Pick the first chair free for the whole window.
            foreach (var chair in chairs)
            {
                var chairBusy = live.Any(a => a.ChairId == chair.Id
                                              && a.StartUtc < slotEnd && cursor < a.EndUtc);
                if (!chairBusy)
                    return Ok(new NextAvailableResponse(cursor, slotEnd, chair.Id, chair.Name));
            }
        }

        return NotFound(new { message = "No free slot found within the search horizon." });
    }

    private static DateTime RoundUpToStep(DateTime t, int stepMins)
    {
        var rem = t.Minute % stepMins;
        var rounded = rem == 0 ? t : t.AddMinutes(stepMins - rem);
        return new DateTime(rounded.Year, rounded.Month, rounded.Day, rounded.Hour, rounded.Minute, 0, DateTimeKind.Utc);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<AppointmentResponse>> Get(Guid id)
    {
        var a = await _db.Appointments
            .Include(x => x.Patient)
            .Include(x => x.AppointmentType)
            .FirstOrDefaultAsync(x => x.Id == id);
        return a is null ? NotFound() : Ok(AppointmentResponse.From(a));
    }

    /// <summary>
    /// Create an appointment. Rejects overlapping provider OR chair slots (double-booking prevention)
    /// and, when a soft-lock owner is supplied, stamps the per-slot soft-lock for the offline diary.
    /// </summary>
    [HttpPost]
    public async Task<ActionResult<AppointmentResponse>> Create(CreateAppointmentRequest req)
    {
        if (req.End <= req.Start)
            return BadRequest(new { message = "End must be after Start." });

        if (!await _db.Patients.AnyAsync(p => p.Id == req.PatientId))
            return BadRequest(new { message = "Patient not found." });
        if (!await _db.Providers.AnyAsync(p => p.Id == req.ProviderId))
            return BadRequest(new { message = "Provider not found." });
        if (!await _db.Chairs.AnyAsync(c => c.Id == req.ChairId))
            return BadRequest(new { message = "Chair not found." });
        if (req.AppointmentTypeId is { } atid && !await _db.AppointmentTypes.AnyAsync(t => t.Id == atid))
            return BadRequest(new { message = "Appointment type not found." });

        var conflict = await FindConflictAsync(req.ProviderId, req.ChairId, req.Start, req.End, null);
        if (conflict is not null)
            return Conflict(new { message = "Double-booking: the provider or chair is already booked for that slot.", conflictId = conflict.Id });

        var appt = new Appointment
        {
            PatientId = req.PatientId,
            ProviderId = req.ProviderId,
            ChairId = req.ChairId,
            AppointmentTypeId = req.AppointmentTypeId,
            StartUtc = req.Start,
            EndUtc = req.End,
            Status = AppointmentStatus.Booked,
            Notes = req.Notes,
            CreatedBy = Actor,
            UpdatedBy = Actor
        };

        if (!string.IsNullOrWhiteSpace(req.SoftLockOwner))
        {
            appt.SoftLockOwner = req.SoftLockOwner;
            appt.SoftLockExpiresUtc = DateTime.UtcNow.AddMinutes(req.SoftLockMinutes is > 0 ? req.SoftLockMinutes.Value : 5);
        }

        _db.Appointments.Add(appt);
        await _db.SaveChangesAsync();

        // Reload navigation props so the response carries patientName + appointmentType name.
        await _db.Entry(appt).Reference(a => a.Patient).LoadAsync();
        if (appt.AppointmentTypeId is not null)
            await _db.Entry(appt).Reference(a => a.AppointmentType).LoadAsync();

        return CreatedAtAction(nameof(Get), new { id = appt.Id }, AppointmentResponse.From(appt));
    }

    /// <summary>Reschedule an appointment to a new slot, enforcing the reschedule cap (default 2).</summary>
    [HttpPost("{id:guid}/reschedule")]
    public async Task<ActionResult<AppointmentResponse>> Reschedule(Guid id, RescheduleAppointmentRequest req)
    {
        var appt = await _db.Appointments.FindAsync(id);
        if (appt is null) return NotFound();
        if (req.End <= req.Start)
            return BadRequest(new { message = "End must be after Start." });
        if (appt.RescheduleCount >= DefaultRescheduleCap)
            return Conflict(new { message = $"Reschedule cap reached ({DefaultRescheduleCap}). Cancel and re-book instead." });

        var providerId = req.ProviderId ?? appt.ProviderId;
        var chairId = req.ChairId ?? appt.ChairId;
        var conflict = await FindConflictAsync(providerId, chairId, req.Start, req.End, appt.Id);
        if (conflict is not null)
            return Conflict(new { message = "Double-booking: the provider or chair is already booked for that slot.", conflictId = conflict.Id });

        appt.ProviderId = providerId;
        appt.ChairId = chairId;
        appt.StartUtc = req.Start;
        appt.EndUtc = req.End;
        appt.RescheduleCount += 1;
        appt.UpdatedAtUtc = DateTime.UtcNow;
        appt.UpdatedBy = Actor;

        await _db.SaveChangesAsync();
        return Ok(AppointmentResponse.From(appt));
    }

    /// <summary>Cancel an appointment (frees the slot).</summary>
    [HttpPost("{id:guid}/cancel")]
    public async Task<ActionResult<AppointmentResponse>> Cancel(Guid id)
    {
        var appt = await _db.Appointments.FindAsync(id);
        if (appt is null) return NotFound();
        appt.Status = AppointmentStatus.Cancelled;
        appt.SoftLockOwner = null;
        appt.SoftLockExpiresUtc = null;
        appt.UpdatedAtUtc = DateTime.UtcNow;
        appt.UpdatedBy = Actor;
        await _db.SaveChangesAsync();
        return Ok(AppointmentResponse.From(appt));
    }

    /// <summary>Flag an appointment as a no-show.</summary>
    [HttpPost("{id:guid}/no-show")]
    public async Task<ActionResult<AppointmentResponse>> NoShow(Guid id)
    {
        var appt = await _db.Appointments.FindAsync(id);
        if (appt is null) return NotFound();
        appt.Status = AppointmentStatus.NoShow;
        appt.NoShowFlag = true;
        appt.NoShowMarkedUtc = DateTime.UtcNow;
        appt.UpdatedAtUtc = DateTime.UtcNow;
        appt.UpdatedBy = Actor;
        await _db.SaveChangesAsync();
        return Ok(AppointmentResponse.From(appt));
    }

    /// <summary>
    /// Returns the first existing appointment whose slot overlaps [start,end) for the same provider
    /// or chair (excluding cancelled/no-show and an optionally-excluded appointment id).
    /// </summary>
    private Task<Appointment?> FindConflictAsync(Guid providerId, Guid chairId, DateTime start, DateTime end, Guid? excludeId)
    {
        return _db.Appointments.FirstOrDefaultAsync(a =>
            (excludeId == null || a.Id != excludeId) &&
            !FreeingStatuses.Contains(a.Status) &&
            (a.ProviderId == providerId || a.ChairId == chairId) &&
            a.StartUtc < end && start < a.EndUtc);
    }
}
