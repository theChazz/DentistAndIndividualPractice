namespace PraxisDental.Data.Entities;

/// <summary>
/// Patient identity, contacts, preferred language and POPIA/HPCSA retention metadata.
/// Special personal information — full audit + sync via <see cref="BaseEntity"/>.
/// </summary>
public class Patient : BaseEntity
{
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;

    /// <summary>SA 13-digit ID number (nullable when a passport is used instead).</summary>
    public string? SaIdNumber { get; set; }

    /// <summary>Passport number for non-SA-ID patients.</summary>
    public string? PassportNumber { get; set; }

    public DateTime? DateOfBirth { get; set; }

    /// <summary>Preferred communication / consent language.</summary>
    public Language Language { get; set; } = Language.EN;

    // Contacts.
    public string? MobileNumber { get; set; }
    public string? Email { get; set; }
    public string? AddressLine { get; set; }

    // HPCSA / POPIA retention metadata.
    public DateTime? LastConsultUtc { get; set; }
    public bool IsMinor { get; set; }
    /// <summary>Computed retention horizon: 6yr from last consult, minors to 21, lifetime for incapacitated.</summary>
    public DateTime? RetentionUntilUtc { get; set; }

    // Navigation.
    public ICollection<MedicalAidMembership> MedicalAidMemberships { get; set; } = new List<MedicalAidMembership>();
    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
    public ICollection<TreatmentPlan> TreatmentPlans { get; set; } = new List<TreatmentPlan>();
    public ICollection<ClinicalNote> ClinicalNotes { get; set; } = new List<ClinicalNote>();
    public ICollection<ToothChartEntry> ToothChartEntries { get; set; } = new List<ToothChartEntry>();
    public ICollection<ConsentRecord> ConsentRecords { get; set; } = new List<ConsentRecord>();
    public ICollection<Invoice> Invoices { get; set; } = new List<Invoice>();
}
