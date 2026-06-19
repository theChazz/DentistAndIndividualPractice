using System.ComponentModel.DataAnnotations;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Dtos;

public record RecordPaymentRequest(
    [Required] Guid InvoiceId,
    [Required] PaymentMethod Method,
    [Required, Range(1, long.MaxValue)] long AmountCents,
    /// <summary>Client-supplied idempotency key. A repeat with the same key returns the existing payment.</summary>
    [Required] string IdempotencyKey,
    string? GatewayRef,
    PaymentState State = PaymentState.Confirmed);

public record PaymentResponse(
    Guid Id,
    Guid InvoiceId,
    PaymentMethod Method,
    PaymentState State,
    string IdempotencyKey,
    string? GatewayRef,
    long AmountCents,
    DateTime? ConfirmedUtc)
{
    public static PaymentResponse From(Payment p) => new(
        p.Id, p.InvoiceId, p.Method, p.State, p.IdempotencyKey, p.GatewayRef, p.AmountCents, p.ConfirmedUtc);
}
