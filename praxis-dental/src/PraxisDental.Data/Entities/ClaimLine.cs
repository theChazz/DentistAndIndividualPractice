namespace PraxisDental.Data.Entities;

/// <summary>A claim line: procedure + ICD-10 + claimed/paid amounts in cents.</summary>
public class ClaimLine : BaseEntity
{
    public Guid ClaimId { get; set; }
    public Claim? Claim { get; set; }

    public Guid ProcedureCodeId { get; set; }
    public ProcedureCode? ProcedureCode { get; set; }

    public Guid? Icd10CodeId { get; set; }
    public Icd10Code? Icd10Code { get; set; }

    public string? ToothNumber { get; set; }

    /// <summary>Amount claimed, in integer cents (ZAR).</summary>
    public long ClaimedCents { get; set; }

    /// <summary>Amount the scheme actually paid, in integer cents (ZAR).</summary>
    public long PaidCents { get; set; }

    /// <summary>Per-line reason code (e.g. short-pay reason).</summary>
    public string? ReasonCode { get; set; }
}
