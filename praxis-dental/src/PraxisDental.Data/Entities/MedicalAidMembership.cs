namespace PraxisDental.Data.Entities;

/// <summary>Patient's medical-aid scheme membership and surfaced eligibility tier.</summary>
public class MedicalAidMembership : BaseEntity
{
    public Guid PatientId { get; set; }
    public Patient? Patient { get; set; }

    /// <summary>Scheme name (Discovery, GEMS, Bonitas, Momentum, Medshield...).</summary>
    public string Scheme { get; set; } = string.Empty;

    /// <summary>Plan/option within the scheme.</summary>
    public string Plan { get; set; } = string.Empty;

    public string MemberNo { get; set; } = string.Empty;

    /// <summary>Dependant code (00 = principal member).</summary>
    public string? DependentCode { get; set; }

    /// <summary>How much benefit visibility the switch returns for this scheme/plan.</summary>
    public EligibilityTier EligibilityTier { get; set; } = EligibilityTier.T1;

    public bool IsPrimary { get; set; }
}
