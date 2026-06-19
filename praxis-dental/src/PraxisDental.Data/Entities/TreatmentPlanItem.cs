namespace PraxisDental.Data.Entities;

/// <summary>A planned procedure line: SADA procedure + ICD-10 diagnosis + estimated cents.</summary>
public class TreatmentPlanItem : BaseEntity
{
    public Guid TreatmentPlanId { get; set; }
    public TreatmentPlan? TreatmentPlan { get; set; }

    public Guid ProcedureCodeId { get; set; }
    public ProcedureCode? ProcedureCode { get; set; }

    public Guid? Icd10CodeId { get; set; }
    public Icd10Code? Icd10Code { get; set; }

    /// <summary>Optional tooth number this item applies to.</summary>
    public string? ToothNumber { get; set; }

    public int Phase { get; set; } = 1;

    /// <summary>Estimated amount in integer cents (ZAR).</summary>
    public long EstimatedCents { get; set; }
}
