using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Services;

/// <summary>Issues signed JWT bearer tokens for authenticated <see cref="AppUser"/>s.</summary>
public interface ITokenService
{
    /// <summary>Creates a signed JWT carrying the user's id, email and RBAC role.</summary>
    string CreateToken(AppUser user);
}
