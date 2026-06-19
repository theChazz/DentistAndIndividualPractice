namespace PraxisDental.Data.Entities;

/// <summary>A billing practitioner (dentist / hygienist / specialist) with their own practice + HPCSA numbers.</summary>
public class Provider : BaseEntity
{
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;

    public ProviderType ProviderType { get; set; } = ProviderType.Dentist;

    /// <summary>BHF practice number used for claims.</summary>
    public string PracticeNumber { get; set; } = string.Empty;

    /// <summary>HPCSA registration number.</summary>
    public string HpcsaNumber { get; set; } = string.Empty;

    public bool IsActive { get; set; } = true;

    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
}
