using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using PraxisDental.Api.Controllers;
using PraxisDental.Api.Dtos;
using PraxisDental.Api.Services;
using PraxisDental.Data.Entities;
using Claim = System.Security.Claims.Claim;

namespace PraxisDental.Tests;

public class RegistrationHardeningTests
{
    private sealed class StubTokens : ITokenService
    {
        public string CreateToken(AppUser user) => "stub-token";
    }

    private static AuthController NewController(
        PraxisDental.Data.PraxisDentalDbContext db, ClaimsPrincipal? user = null)
    {
        var c = new AuthController(db, new StubTokens(), new PasswordHasher())
        {
            ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext { User = user ?? new ClaimsPrincipal(new ClaimsIdentity()) }
            }
        };
        return c;
    }

    private static ClaimsPrincipal AuthenticatedAs(string role) =>
        new(new ClaimsIdentity(new[]
        {
            new Claim(ClaimTypes.Email, $"{role}@praxisdental.local"),
            new Claim(ClaimTypes.Role, role)
        }, "test"));

    [Fact]
    public async Task Bootstrap_FirstAnonymousRegistration_CreatesOwner_IgnoringRequestedRole()
    {
        using var t = new TestDb();
        var c = NewController(t.Db); // unauthenticated

        var res = await c.Register(new RegisterRequest("first@praxisdental.local", "Password!1", "First", UserRole.Reception));

        var ok = Assert.IsType<OkObjectResult>(res.Result);
        var auth = Assert.IsType<AuthResponse>(ok.Value);
        Assert.Equal(UserRole.Owner, auth.Role); // requested Reception is ignored on bootstrap
    }

    [Fact]
    public async Task PublicAnonymous_CannotCreatePrivilegedAccount_AfterBootstrap()
    {
        using var t = new TestDb();
        // Bootstrap an Owner first.
        await NewController(t.Db).Register(new RegisterRequest("owner@praxisdental.local", "Password!1", "Owner", null));

        // Now an anonymous caller tries to self-register as Owner.
        var res = await NewController(t.Db).Register(
            new RegisterRequest("evil@praxisdental.local", "Password!1", "Evil", UserRole.Owner));

        Assert.IsType<ForbidResult>(res.Result);
        Assert.DoesNotContain(t.Db.AppUsers, u => u.Email == "evil@praxisdental.local");
    }

    [Fact]
    public async Task Owner_CanRegisterUserWithRole()
    {
        using var t = new TestDb();
        await NewController(t.Db).Register(new RegisterRequest("owner@praxisdental.local", "Password!1", "Owner", null));

        var res = await NewController(t.Db, AuthenticatedAs(nameof(UserRole.Owner)))
            .Register(new RegisterRequest("recep@praxisdental.local", "Password!1", "Recep", UserRole.Reception));

        var ok = Assert.IsType<OkObjectResult>(res.Result);
        var auth = Assert.IsType<AuthResponse>(ok.Value);
        Assert.Equal(UserRole.Reception, auth.Role);
    }

    [Fact]
    public async Task NonPrivilegedAuthenticatedUser_CannotRegister()
    {
        using var t = new TestDb();
        await NewController(t.Db).Register(new RegisterRequest("owner@praxisdental.local", "Password!1", "Owner", null));

        var res = await NewController(t.Db, AuthenticatedAs(nameof(UserRole.Reception)))
            .Register(new RegisterRequest("x@praxisdental.local", "Password!1", "X", UserRole.Owner));

        Assert.IsType<ForbidResult>(res.Result);
    }
}
