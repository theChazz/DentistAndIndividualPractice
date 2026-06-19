namespace PraxisDental.Data.Entities;

/// <summary>A phased treatment plan with cost estimates for a patient.</summary>
public class TreatmentPlan : BaseEntity
{
    public Guid PatientId { get; set; }
    public Patient? Patient { get; set; }

    public string? Name { get; set; }

    public TreatmentPlanStatus Status { get; set; } = TreatmentPlanStatus.Draft;

    /// <summary>Total estimated cost across items, in integer cents (ZAR).</summary>
    public long EstimatedTotalCents { get; set; }

    public ICollection<TreatmentPlanItem> Items { get; set; } = new List<TreatmentPlanItem>();
}
