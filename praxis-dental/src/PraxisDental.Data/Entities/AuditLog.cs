namespace PraxisDental.Data.Entities;

/// <summary>POPIA audit-trail entry — who did what to which entity, when.</summary>
public class AuditLog : BaseEntity
{
    /// <summary>Entity type name (e.g. "Patient").</summary>
    public string Entity { get; set; } = string.Empty;

    /// <summary>Affected entity's id.</summary>
    public Guid EntityId { get; set; }

    /// <summary>Action performed (Create/Update/Delete/View/Export...).</summary>
    public string Action { get; set; } = string.Empty;

    /// <summary>Acting user.</summary>
    public string? UserId { get; set; }

    public DateTime Utc { get; set; } = DateTime.UtcNow;

    /// <summary>Free-form detail / justification trail.</summary>
    public string? Detail { get; set; }
}
