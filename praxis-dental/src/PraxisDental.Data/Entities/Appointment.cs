namespace PraxisDental.Data.Entities;

/// <summary>
/// A per-provider/per-chair booking. Carries soft-lock fields for the multi-machine offline diary
/// (per-slot soft-lock + reconciliation queue, no silent overwrite) and no-show/reschedule levers.
/// </summary>
public class Appointment : BaseEntity
{
    public Guid PatientId { get; set; }
    public Patient? Patient { get; set; }

    public Guid ProviderId { get; set; }
    public Provider? Provider { get; set; }

    public Guid ChairId { get; set; }
    public Chair? Chair { get; set; }

    public Guid? AppointmentTypeId { get; set; }
    public AppointmentType? AppointmentType { get; set; }

    public DateTime StartUtc { get; set; }
    public DateTime EndUtc { get; set; }

    public AppointmentStatus Status { get; set; } = AppointmentStatus.Booked;

    // Soft-lock fields (per-slot ownership for offline/multi-machine reconciliation).
    public string? SoftLockOwner { get; set; }
    public DateTime? SoftLockExpiresUtc { get; set; }

    // No-show / reschedule levers.
    public bool NoShowFlag { get; set; }
    public DateTime? NoShowMarkedUtc { get; set; }
    public int RescheduleCount { get; set; }

    public string? Notes { get; set; }
}
