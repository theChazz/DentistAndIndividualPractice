namespace PraxisDental.Data.Entities;

/// <summary>A SARS-compliant tax invoice to the patient (no diagnosis text — ICD-10 code only on lines).</summary>
public class Invoice : BaseEntity
{
    public Guid PatientId { get; set; }
    public Patient? Patient { get; set; }

    public Guid? ClaimId { get; set; }
    public Claim? Claim { get; set; }

    public string InvoiceNumber { get; set; } = string.Empty;

    public InvoiceStatus Status { get; set; } = InvoiceStatus.Draft;

    public DateTime IssuedUtc { get; set; } = DateTime.UtcNow;

    /// <summary>Total invoice amount in integer cents (ZAR).</summary>
    public long TotalCents { get; set; }

    /// <summary>Patient liability (fee minus expected scheme payment) in integer cents (ZAR).</summary>
    public long PatientLiabilityCents { get; set; }

    public ICollection<InvoiceLine> Lines { get; set; } = new List<InvoiceLine>();
    public ICollection<Payment> Payments { get; set; } = new List<Payment>();
}
