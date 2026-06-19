namespace PraxisDental.Data.Entities;

/// <summary>An operatory/chair — the scarce scheduling capacity unit (shared between dentist and hygienist).</summary>
public class Chair : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;

    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
}
