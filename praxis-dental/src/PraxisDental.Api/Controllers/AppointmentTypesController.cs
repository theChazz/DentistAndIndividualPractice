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
[Route("api/v1/appointment-types")]
public class AppointmentTypesController : ControllerBase
{
    private readonly PraxisDentalDbContext _db;
    public AppointmentTypesController(PraxisDentalDbContext db) => _db = db;

    private string Actor => User.FindFirstValue(ClaimTypes.Email) ?? User.Identity?.Name ?? "unknown";

    [HttpGet]
    public async Task<ActionResult<IEnumerable<AppointmentTypeResponse>>> List()
    {
        var list = await _db.AppointmentTypes.Where(t => t.IsActive).OrderBy(t => t.Name).ToListAsync();
        return Ok(list.Select(AppointmentTypeResponse.From));
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<AppointmentTypeResponse>> Get(Guid id)
    {
        var t = await _db.AppointmentTypes.FindAsync(id);
        return t is null ? NotFound() : Ok(AppointmentTypeResponse.From(t));
    }

    [HttpPost]
    [Authorize(Policy = "area:settings")]
    public async Task<ActionResult<AppointmentTypeResponse>> Create(CreateAppointmentTypeRequest req)
    {
        var name = (req.Name ?? "").Trim();
        if (string.IsNullOrEmpty(name))
            return BadRequest(new { message = "Name is required." });
        if (req.DurationMinutes <= 0)
            return BadRequest(new { message = "DurationMinutes must be positive." });

        var type = new AppointmentType
        {
            Name = name,
            DefaultDurationMins = req.DurationMinutes,
            IsActive = true,
            CreatedBy = Actor,
            UpdatedBy = Actor
        };
        _db.AppointmentTypes.Add(type);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = type.Id }, AppointmentTypeResponse.From(type));
    }
}
