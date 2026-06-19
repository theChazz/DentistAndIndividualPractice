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
[Route("api/v1/payments")]
public class PaymentsController : ControllerBase
{
    private readonly PraxisDentalDbContext _db;
    public PaymentsController(PraxisDentalDbContext db) => _db = db;

    private string Actor => User.FindFirstValue(ClaimTypes.Email) ?? User.Identity?.Name ?? "unknown";

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<PaymentResponse>> Get(Guid id)
    {
        var p = await _db.Payments.FindAsync(id);
        return p is null ? NotFound() : Ok(PaymentResponse.From(p));
    }

    /// <summary>List payments for an invoice.</summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<PaymentResponse>>> List([FromQuery] Guid invoiceId)
    {
        var list = await _db.Payments.Where(p => p.InvoiceId == invoiceId).ToListAsync();
        return Ok(list.Select(PaymentResponse.From));
    }

    /// <summary>
    /// Record a payment. Idempotent on <see cref="RecordPaymentRequest.IdempotencyKey"/>: a repeat with
    /// the same key returns the existing payment (HTTP 200) and never double-charges.
    /// </summary>
    [HttpPost]
    public async Task<ActionResult<PaymentResponse>> Record(RecordPaymentRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.IdempotencyKey))
            return BadRequest(new { message = "IdempotencyKey is required." });

        var existing = await _db.Payments.FirstOrDefaultAsync(p => p.IdempotencyKey == req.IdempotencyKey);
        if (existing is not null)
            return Ok(PaymentResponse.From(existing));

        if (!await _db.Invoices.AnyAsync(i => i.Id == req.InvoiceId))
            return NotFound(new { message = "Invoice not found." });

        var payment = new Payment
        {
            InvoiceId = req.InvoiceId,
            Method = req.Method,
            AmountCents = req.AmountCents,
            IdempotencyKey = req.IdempotencyKey,
            GatewayRef = req.GatewayRef,
            State = req.State,
            ConfirmedUtc = req.State == PaymentState.Confirmed ? DateTime.UtcNow : null,
            CreatedBy = Actor,
            UpdatedBy = Actor
        };

        _db.Payments.Add(payment);
        try
        {
            await _db.SaveChangesAsync();
        }
        catch (DbUpdateException)
        {
            // Lost a race on the unique idempotency-key index — return the winner, never double-charge.
            var winner = await _db.Payments.FirstOrDefaultAsync(p => p.IdempotencyKey == req.IdempotencyKey);
            if (winner is not null) return Ok(PaymentResponse.From(winner));
            throw;
        }

        return CreatedAtAction(nameof(Get), new { id = payment.Id }, PaymentResponse.From(payment));
    }
}
