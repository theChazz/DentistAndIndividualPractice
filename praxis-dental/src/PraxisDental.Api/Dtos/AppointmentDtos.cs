using System.ComponentModel.DataAnnotations;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Dtos;

public record CreateAppointmentRequest(
    [Required] Guid PatientId,
    [Required] Guid ProviderId,
    [Required] Guid ChairId,
    Guid? AppointmentTypeId,
    [Required] DateTime Start,
    [Required] DateTime End,
    string? Notes = null,
    /// <summary>When set, the slot is created with a soft-lock held by this owner (offline diary hold).</summary>
    string? SoftLockOwner = null,
    int? SoftLockMinutes = null);

/// <summary>The next free slot for a provider: chosen chair plus the slot bounds.</summary>
public record NextAvailableResponse(DateTime Start, DateTime End, Guid ChairId, string ChairName);

public record RescheduleAppointmentRequest(
    [Required] DateTime Start,
    [Required] DateTime End,
    Guid? ChairId,
    Guid? ProviderId);

/// <summary>
/// Contract-shaped appointment row. <c>start</c>/<c>end</c> are the slot bounds, <c>status</c> is the
/// enum serialized as a string, <c>appointmentType</c> is the type name, <c>patientName</c> is denormalised.
/// </summary>
public record AppointmentResponse(
    Guid Id,
    Guid PatientId,
    string? PatientName,
    Guid ProviderId,
    Guid ChairId,
    DateTime Start,
    DateTime End,
    AppointmentStatus Status,
    string? AppointmentType,
    Guid? AppointmentTypeId,
    string? SoftLockOwner,
    DateTime? SoftLockExpiresUtc,
    bool NoShowFlag,
    int RescheduleCount,
    string? Notes)
{
    public static AppointmentResponse From(Appointment a) => new(
        a.Id, a.PatientId,
        a.Patient is null ? null : $"{a.Patient.FirstName} {a.Patient.LastName}".Trim(),
        a.ProviderId, a.ChairId, a.StartUtc, a.EndUtc,
        a.Status, a.AppointmentType?.Name, a.AppointmentTypeId,
        a.SoftLockOwner, a.SoftLockExpiresUtc, a.NoShowFlag, a.RescheduleCount, a.Notes);
}
