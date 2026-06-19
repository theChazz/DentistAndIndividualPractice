using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisDental.Api.Dtos;
using PraxisDental.Api.Services;
using PraxisDental.Data;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Controllers;

[ApiController]
[Route("api/v1/auth")]
public class AuthController : ControllerBase
{
    private readonly PraxisDentalDbContext _db;
    private readonly ITokenService _tokens;
    private readonly IPasswordHasher _hasher;

    public AuthController(PraxisDentalDbContext db, ITokenService tokens, IPasswordHasher hasher)
    {
        _db = db;
        _tokens = tokens;
        _hasher = hasher;
    }

    /// <summary>
    /// Register a staff user. NOT an open self-service hole:
    /// <list type="bullet">
    /// <item>Bootstrap: if there are zero users, the first (anonymous) registration creates an Owner.</item>
    /// <item>Otherwise the caller MUST be an authenticated Owner or Manager, and only they may set a role.</item>
    /// </list>
    /// A public, unauthenticated caller can never create a privileged account.
    /// </summary>
    [AllowAnonymous]
    [HttpPost("register")]
    public async Task<ActionResult<AuthResponse>> Register(RegisterRequest req)
    {
        var email = req.Email.Trim().ToLowerInvariant();

        var isBootstrap = !await _db.AppUsers.AnyAsync();
        UserRole role;

        if (isBootstrap)
        {
            // First-ever account is always the Owner, regardless of what the body asked for.
            role = UserRole.Owner;
        }
        else
        {
            // After bootstrap, registration is privileged: only an authenticated Owner/Manager may do it.
            if (User.Identity?.IsAuthenticated != true ||
                !(User.IsInRole(nameof(UserRole.Owner)) || User.IsInRole(nameof(UserRole.Manager))))
            {
                return Forbid();
            }
            // An authenticated Owner/Manager may set the role; absent role defaults to Reception.
            role = req.Role ?? UserRole.Reception;
        }

        if (await _db.AppUsers.AnyAsync(u => u.Email == email))
            return Conflict(new { message = "A user with that email already exists." });

        var actor = User.FindFirstValue(ClaimTypes.Email) ?? email;
        var user = new AppUser
        {
            Email = email,
            PasswordHash = _hasher.Hash(req.Password),
            Role = role,
            DisplayName = req.DisplayName,
            IsActive = true,
            CreatedBy = actor,
            UpdatedBy = actor
        };
        _db.AppUsers.Add(user);
        await _db.SaveChangesAsync();

        return Ok(new AuthResponse(_tokens.CreateToken(user), user.Id, user.Email, user.Role, user.DisplayName));
    }

    /// <summary>
    /// The demo login personas the sign-in screen offers ("sign in as another role"). Anonymous so the
    /// login screen can list them before any token exists. All share the demo password.
    /// </summary>
    [AllowAnonymous]
    [HttpGet("personas")]
    public ActionResult<IEnumerable<PersonaDto>> Personas()
    {
        var personas = SeedData.Personas
            .Select(p => new PersonaDto(p.Email, p.DisplayName, p.Role.ToString()))
            .ToList();
        return Ok(personas);
    }

    /// <summary>Authenticate and receive a JWT bearer token.</summary>
    [AllowAnonymous]
    [HttpPost("login")]
    public async Task<ActionResult<AuthResponse>> Login(LoginRequest req)
    {
        var email = req.Email.Trim().ToLowerInvariant();
        var user = await _db.AppUsers.FirstOrDefaultAsync(u => u.Email == email);
        if (user is null || !user.IsActive || !_hasher.Verify(req.Password, user.PasswordHash))
            return Unauthorized(new { message = "Invalid credentials." });

        return Ok(new AuthResponse(_tokens.CreateToken(user), user.Id, user.Email, user.Role, user.DisplayName));
    }
}
