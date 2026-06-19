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
[Route("api/v1/chairs")]
public class ChairsController : ControllerBase
{
    private readonly PraxisDentalDbContext _db;
    public ChairsController(PraxisDentalDbContext db) => _db = db;

    private string Actor => User.FindFirstValue(ClaimTypes.Email) ?? User.Identity?.Name ?? "unknown";

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ChairResponse>>> List()
    {
        var list = await _db.Chairs.Where(c => c.IsActive).OrderBy(c => c.Name).ToListAsync();
        return Ok(list.Select(ChairResponse.From));
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<ChairResponse>> Get(Guid id)
    {
        var c = await _db.Chairs.FindAsync(id);
        return c is null ? NotFound() : Ok(ChairResponse.From(c));
    }

    [HttpPost]
    [Authorize(Policy = "area:settings")]
    public async Task<ActionResult<ChairResponse>> Create(CreateChairRequest req)
    {
        var name = (req.Name ?? "").Trim();
        if (string.IsNullOrEmpty(name))
            return BadRequest(new { message = "Name is required." });

        var chair = new Chair { Name = name, IsActive = true, CreatedBy = Actor, UpdatedBy = Actor };
        _db.Chairs.Add(chair);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = chair.Id }, ChairResponse.From(chair));
    }
}
