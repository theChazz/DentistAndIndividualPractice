using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisDental.Api.Dtos;
using PraxisDental.Data;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/v1/consent")]
public class ConsentController : ControllerBase
{
    private readonly PraxisDentalDbContext _db;
    public ConsentController(PraxisDentalDbContext db) => _db = db;

    private string Actor => User.FindFirstValue(ClaimTypes.Email) ?? User.Identity?.Name ?? "unknown";

    /// <summary>List consent records for a patient (POPIA / Clinical / Marketing WhatsApp).</summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<ConsentResponse>>> List([FromQuery] Guid patientId)
    {
        var list = await _db.ConsentRecords
            .Where(c => c.PatientId == patientId)
            .OrderByDescending(c => c.GrantedUtc)
            .ToListAsync();
        return Ok(list.Select(ConsentResponse.From));
    }

    /// <summary>Capture a new consent record (language-stamped — consent in an un-selected language is invalid).</summary>
    [HttpPost]
    public async Task<ActionResult<ConsentResponse>> Capture(CaptureConsentRequest req)
    {
        if (!await _db.Patients.AnyAsync(p => p.Id == req.PatientId))
            return NotFound(new { message = "Patient not found." });

        var consent = new ConsentRecord
        {
            PatientId = req.PatientId,
            Type = req.Type,
            Version = req.Version,
            Language = req.Language,
            GrantedUtc = DateTime.UtcNow,
            CreatedBy = Actor,
            UpdatedBy = Actor
        };
        _db.ConsentRecords.Add(consent);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(List), new { patientId = req.PatientId }, ConsentResponse.From(consent));
    }

    /// <summary>Withdraw (revoke) a consent record — opt-out honoured.</summary>
    [HttpPost("{id:guid}/revoke")]
    public async Task<ActionResult<ConsentResponse>> Revoke(Guid id)
    {
        var consent = await _db.ConsentRecords.FindAsync(id);
        if (consent is null) return NotFound();
        consent.RevokedUtc = DateTime.UtcNow;
        consent.UpdatedAtUtc = DateTime.UtcNow;
        consent.UpdatedBy = Actor;
        await _db.SaveChangesAsync();
        return Ok(ConsentResponse.From(consent));
    }
}
