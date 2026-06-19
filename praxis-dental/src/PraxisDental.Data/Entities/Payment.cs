namespace PraxisDental.Data.Entities;

/// <summary>
/// A patient payment via an SA rail. Carries an idempotency key and a payment state machine so a
/// load-shedding mid-transaction never double-charges (Uncertain is reconciled against the gateway).
/// </summary>
public class Payment : BaseEntity
{
    public Guid InvoiceId { get; set; }
    public Invoice? Invoice { get; set; }

    public PaymentMethod Method { get; set; } = PaymentMethod.Cash;

    public PaymentState State { get; set; } = PaymentState.Initiated;

    /// <summary>Idempotency key — prevents double-charge on retry/reconnect.</summary>
    public string IdempotencyKey { get; set; } = Guid.NewGuid().ToString("N");

    /// <summary>Gateway transaction reference (Yoco/SnapScan/etc.).</summary>
    public string? GatewayRef { get; set; }

    /// <summary>Amount in integer cents (ZAR).</summary>
    public long AmountCents { get; set; }

    public DateTime? ConfirmedUtc { get; set; }
}
