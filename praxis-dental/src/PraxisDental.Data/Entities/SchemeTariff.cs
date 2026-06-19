namespace PraxisDental.Data.Entities;

/// <summary>
/// Versioned per-scheme tariff amount for a procedure code (no NHRPL since 2010 — each scheme
/// publishes its own). Version + effective date stamping drives stale-tariff warnings.
/// </summary>
public class SchemeTariff : BaseEntity
{
    /// <summary>Scheme name the tariff belongs to.</summary>
    public string Scheme { get; set; } = string.Empty;

    public Guid ProcedureCodeId { get; set; }
    public ProcedureCode? ProcedureCode { get; set; }

    /// <summary>Tariff amount in integer cents (ZAR).</summary>
    public long AmountCents { get; set; }

    public DateTime EffectiveDate { get; set; }

    /// <summary>Version label/number of the scheme tariff file this amount came from.</summary>
    public string Version { get; set; } = string.Empty;
}
