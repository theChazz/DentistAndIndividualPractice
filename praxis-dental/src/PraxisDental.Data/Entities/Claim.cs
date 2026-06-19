namespace PraxisDental.Data.Entities;

/// <summary>A medical-aid claim submitted (or queued offline) through a switching house.</summary>
public class Claim : BaseEntity
{
    public Guid PatientId { get; set; }
    public Patient? Patient { get; set; }

    public Guid ProviderId { get; set; }
    public Provider? Provider { get; set; }

    public Guid? MedicalAidMembershipId { get; set; }
    public MedicalAidMembership? MedicalAidMembership { get; set; }

    public ClaimStatus Status { get; set; } = ClaimStatus.Draft;

    /// <summary>Scheme reason / rejection codes returned by the switch (comma-separated).</summary>
    public string? SchemeReasonCodes { get; set; }

    public DateTime? SubmittedUtc { get; set; }

    /// <summary>Switching-house reference for the submission.</summary>
    public string? SwitchRef { get; set; }

    /// <summary>Pre-authorisation number, when applicable.</summary>
    public string? PreAuthNumber { get; set; }

    public ICollection<ClaimLine> Lines { get; set; } = new List<ClaimLine>();
}
