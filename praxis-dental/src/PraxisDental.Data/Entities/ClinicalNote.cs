namespace PraxisDental.Data.Entities;

/// <summary>Append-only clinical note (immutable text per author) for the HPCSA-compliant record.</summary>
public class ClinicalNote : BaseEntity
{
    public Guid PatientId { get; set; }
    public Patient? Patient { get; set; }

    public Guid? AppointmentId { get; set; }
    public Appointment? Appointment { get; set; }

    /// <summary>The authoring provider/user — append-only per author.</summary>
    public Guid AuthorId { get; set; }

    /// <summary>Immutable note text (never edited once written; corrections are new appended notes).</summary>
    public string Text { get; set; } = string.Empty;

    public DateTime AuthoredUtc { get; set; } = DateTime.UtcNow;
}
