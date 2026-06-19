namespace PraxisDental.Data.Entities;

/// <summary>
/// Audit + sync base for every persisted entity. PII/PHI tables carry these columns so the
/// offline-first sync layer (local UUID + timestamp + sync-state) and POPIA audit trail work.
/// </summary>
public abstract class BaseEntity
{
    public Guid Id { get; set; } = Guid.NewGuid();

    // Audit columns (POPIA / HPCSA).
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAtUtc { get; set; } = DateTime.UtcNow;
    public string? CreatedBy { get; set; }
    public string? UpdatedBy { get; set; }

    // Offline-first sync columns.
    public SyncState SyncState { get; set; } = SyncState.PendingPush;
    public Guid LocalUuid { get; set; } = Guid.NewGuid();

    /// <summary>Optimistic-concurrency token (used as the conflict detector on sync-back).</summary>
    public byte[] RowVersion { get; set; } = Array.Empty<byte>();
}
