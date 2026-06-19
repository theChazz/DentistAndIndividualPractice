namespace PraxisDental.Data.Entities;

/// <summary>A bookable appointment type with a default duration used for slotting.</summary>
public class AppointmentType : BaseEntity
{
    public string Name { get; set; } = string.Empty;

    /// <summary>Default duration in minutes.</summary>
    public int DefaultDurationMins { get; set; } = 30;

    public bool IsActive { get; set; } = true;

    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
}
