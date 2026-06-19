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
[Route("api/v1/providers")]
public class ProvidersController : ControllerBase
{
    private readonly PraxisDentalDbContext _db;
    public ProvidersController(PraxisDentalDbContext db) => _db = db;

    private string Actor => User.FindFirstValue(ClaimTypes.Email) ?? User.Identity?.Name ?? "unknown";

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ProviderResponse>>> List()
    {
        var list = await _db.Providers.Where(p => p.IsActive).OrderBy(p => p.LastName).ToListAsync();
        return Ok(list.Select(ProviderResponse.From));
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<ProviderResponse>> Get(Guid id)
    {
        var p = await _db.Providers.FindAsync(id);
        return p is null ? NotFound() : Ok(ProviderResponse.From(p));
    }

    [HttpPost]
    [Authorize(Policy = "area:settings")]
    public async Task<ActionResult<ProviderResponse>> Create(CreateProviderRequest req)
    {
        var discipline = (req.Discipline ?? "").Trim().ToLowerInvariant();
        var type = discipline switch
        {
            "dentist" => ProviderType.Dentist,
            "hygienist" => ProviderType.Hygienist,
            _ => (ProviderType?)null
        };
        if (type is null)
            return BadRequest(new { message = "Discipline must be 'dentist' or 'hygienist'." });

        // Split the single "name" into first/last to fit the entity (no schema change).
        var name = (req.Name ?? "").Trim();
        if (string.IsNullOrEmpty(name))
            return BadRequest(new { message = "Name is required." });
        var parts = name.Split(' ', 2, StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
        var first = parts.Length > 0 ? parts[0] : name;
        var last = parts.Length > 1 ? parts[1] : "";

        var provider = new Provider
        {
            FirstName = first,
            LastName = last,
            ProviderType = type.Value,
            IsActive = true,
            CreatedBy = Actor,
            UpdatedBy = Actor
        };
        _db.Providers.Add(provider);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = provider.Id }, ProviderResponse.From(provider));
    }
}
