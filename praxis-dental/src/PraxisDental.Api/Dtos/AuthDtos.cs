using System.ComponentModel.DataAnnotations;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Dtos;

public record RegisterRequest(
    [Required, EmailAddress] string Email,
    [Required, MinLength(8)] string Password,
    string? DisplayName,
    /// <summary>
    /// Requested role. Ignored on bootstrap (first-ever user is always Owner). Otherwise only an
    /// authenticated Owner/Manager may supply it; a missing role defaults to Reception.
    /// </summary>
    UserRole? Role = null);

public record LoginRequest(
    [Required, EmailAddress] string Email,
    [Required] string Password);

public record AuthResponse(string Token, Guid UserId, string Email, UserRole Role, string? DisplayName);
