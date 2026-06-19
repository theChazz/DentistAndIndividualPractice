using System.ComponentModel.DataAnnotations;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Dtos;

// ---- Providers ----
public record CreateProviderRequest(
    [Required] string Name,
    /// <summary>"dentist" or "hygienist".</summary>
    [Required] string Discipline);

public record ProviderResponse(Guid Id, string Name, string Discipline)
{
    public static ProviderResponse From(Provider p) => new(
        p.Id, $"{p.FirstName} {p.LastName}".Trim(), DisciplineOf(p.ProviderType));

    private static string DisciplineOf(ProviderType t) => t switch
    {
        ProviderType.Hygienist => "hygienist",
        _ => "dentist"
    };
}

// ---- Chairs ----
public record CreateChairRequest([Required] string Name);
public record ChairResponse(Guid Id, string Name)
{
    public static ChairResponse From(Chair c) => new(c.Id, c.Name);
}

// ---- Appointment types ----
public record CreateAppointmentTypeRequest(
    [Required] string Name,
    [Range(1, 600)] int DurationMinutes);

public record AppointmentTypeResponse(Guid Id, string Name, int DurationMinutes)
{
    public static AppointmentTypeResponse From(AppointmentType t) => new(t.Id, t.Name, t.DefaultDurationMins);
}
