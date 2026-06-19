namespace PraxisDental.Data.Entities;

/// <summary>ICD-10 diagnosis code — mandatory per claim line; a frequent rejection cause if missing/invalid.</summary>
public class Icd10Code : BaseEntity
{
    public string Code { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
}
