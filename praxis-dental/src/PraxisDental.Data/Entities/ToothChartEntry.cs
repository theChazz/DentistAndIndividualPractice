namespace PraxisDental.Data.Entities;

/// <summary>Odontogram entry: a tooth + surface with existing/planned/completed status.</summary>
public class ToothChartEntry : BaseEntity
{
    public Guid PatientId { get; set; }
    public Patient? Patient { get; set; }

    /// <summary>Tooth number (FDI notation).</summary>
    public string ToothNumber { get; set; } = string.Empty;

    /// <summary>Surface (e.g. M, O, D, B, L) — optional for whole-tooth status.</summary>
    public string? Surface { get; set; }

    public ToothStatus Status { get; set; } = ToothStatus.Existing;

    public string? Notes { get; set; }
}
