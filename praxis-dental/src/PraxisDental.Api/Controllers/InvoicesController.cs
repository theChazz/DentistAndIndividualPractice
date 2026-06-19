using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisDental.Api.Dtos;
using PraxisDental.Data;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Controllers;

[ApiController]
[Authorize(Policy = "area:payments")]
[Route("api/v1/invoices")]
public class InvoicesController : ControllerBase
{
    private readonly PraxisDentalDbContext _db;
    public InvoicesController(PraxisDentalDbContext db) => _db = db;

    private string Actor => User.FindFirstValue(ClaimTypes.Email) ?? User.Identity?.Name ?? "unknown";

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<InvoiceResponse>> Get(Guid id)
    {
        var i = await _db.Invoices
            .Include(x => x.Lines).ThenInclude(l => l.ProcedureCode)
            .Include(x => x.Payments)
            .FirstOrDefaultAsync(x => x.Id == id);
        return i is null ? NotFound() : Ok(InvoiceResponse.FromDetailed(i));
    }

    /// <summary>
    /// Create an invoice for a patient. Builds the lines, sums the total in integer cents and issues it
    /// so the patient -> invoice -> payment flow works (a payment needs an existing invoice).
    /// </summary>
    [HttpPost]
    public async Task<ActionResult<InvoiceResponse>> Create(CreateInvoiceRequest req)
    {
        if (!await _db.Patients.AnyAsync(p => p.Id == req.PatientId))
            return BadRequest(new { message = "Patient not found." });

        if (req.AppointmentId is { } aid && !await _db.Appointments.AnyAsync(a => a.Id == aid))
            return BadRequest(new { message = "Appointment not found." });

        if (req.Lines is null || req.Lines.Count == 0)
            return BadRequest(new { message = "At least one invoice line is required." });

        // Resolve any supplied procedure codes so lines link back to the catalogue when possible.
        var codes = req.Lines.Where(l => !string.IsNullOrWhiteSpace(l.Code))
                             .Select(l => l.Code!.Trim()).Distinct().ToList();
        var procByCode = codes.Count == 0
            ? new Dictionary<string, ProcedureCode>()
            : await _db.ProcedureCodes.Where(p => codes.Contains(p.Code))
                .ToDictionaryAsync(p => p.Code, p => p);

        var invoice = new Invoice
        {
            PatientId = req.PatientId,
            InvoiceNumber = await NextInvoiceNumberAsync(),
            Status = InvoiceStatus.Issued,
            IssuedUtc = DateTime.UtcNow,
            CreatedBy = Actor,
            UpdatedBy = Actor
        };

        long total = 0;
        foreach (var l in req.Lines)
        {
            ProcedureCode? pc = null;
            if (!string.IsNullOrWhiteSpace(l.Code))
                procByCode.TryGetValue(l.Code!.Trim(), out pc);

            invoice.Lines.Add(new InvoiceLine
            {
                Description = l.Description,
                ProcedureCodeId = pc?.Id,
                Quantity = 1,
                UnitPriceCents = l.AmountCents,
                LineTotalCents = l.AmountCents,
                CreatedBy = Actor,
                UpdatedBy = Actor
            });
            total += l.AmountCents;
        }

        invoice.TotalCents = total;
        invoice.PatientLiabilityCents = total;

        _db.Invoices.Add(invoice);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = invoice.Id }, InvoiceResponse.From(invoice));
    }

    /// <summary>Generates the next INV-{yyyy}-{seq} number based on the count of invoices this year.</summary>
    private async Task<string> NextInvoiceNumberAsync()
    {
        var year = DateTime.UtcNow.Year;
        var prefix = $"INV-{year}-";
        var count = await _db.Invoices.CountAsync(i => i.InvoiceNumber.StartsWith(prefix));
        return $"{prefix}{(count + 1):D5}";
    }
}
