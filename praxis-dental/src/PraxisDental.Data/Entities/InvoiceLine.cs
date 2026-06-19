namespace PraxisDental.Data.Entities;

/// <summary>An invoice line. References ICD-10 by code only (no diagnosis text on shared invoices).</summary>
public class InvoiceLine : BaseEntity
{
    public Guid InvoiceId { get; set; }
    public Invoice? Invoice { get; set; }

    public Guid? ProcedureCodeId { get; set; }
    public ProcedureCode? ProcedureCode { get; set; }

    public Guid? Icd10CodeId { get; set; }
    public Icd10Code? Icd10Code { get; set; }

    public string Description { get; set; } = string.Empty;

    public int Quantity { get; set; } = 1;

    /// <summary>Unit price in integer cents (ZAR).</summary>
    public long UnitPriceCents { get; set; }

    /// <summary>Line total in integer cents (ZAR).</summary>
    public long LineTotalCents { get; set; }
}
