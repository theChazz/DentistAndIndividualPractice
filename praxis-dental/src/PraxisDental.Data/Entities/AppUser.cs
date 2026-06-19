namespace PraxisDental.Data.Entities;

/// <summary>A staff login. RBAC role enforced at the API boundary; MFA for staff.</summary>
public class AppUser : BaseEntity
{
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;

    public UserRole Role { get; set; } = UserRole.Reception;

    public string? DisplayName { get; set; }

    public bool IsActive { get; set; } = true;
}
