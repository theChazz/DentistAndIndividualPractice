namespace PraxisDental.Data.Entities;

/// <summary>
/// Versioned, channel-/language-specific consent (POPIA / Clinical / Marketing WhatsApp).
/// Consent rendered in an un-selected language is invalid, so language is stamped.
/// </summary>
public class ConsentRecord : BaseEntity
{
    public Guid PatientId { get; set; }
    public Patient? Patient { get; set; }

    public ConsentType Type { get; set; } = ConsentType.POPIA;

    /// <summary>Version of the consent copy that was presented/agreed.</summary>
    public string Version { get; set; } = string.Empty;

    /// <summary>Language the consent was rendered/agreed in.</summary>
    public Language Language { get; set; } = Language.EN;

    public DateTime GrantedUtc { get; set; } = DateTime.UtcNow;

    /// <summary>Set when consent is withdrawn (opt-out honoured).</summary>
    public DateTime? RevokedUtc { get; set; }
}
