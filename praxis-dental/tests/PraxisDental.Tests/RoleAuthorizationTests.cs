using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;

namespace PraxisDental.Tests;

/// <summary>
/// End-to-end RBAC matrix checks against the real ASP.NET Core pipeline (policies registered in
/// Program.cs). Proves: Owner passes every area; scoped roles get 403 Forbidden (NOT 401) where the
/// matrix denies them; and supporting GETs the Diary depends on stay open to any authenticated staff.
/// </summary>
public class RoleAuthorizationTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly WebApplicationFactory<Program> _factory;
    public RoleAuthorizationTests(WebApplicationFactory<Program> factory) => _factory = factory;

    private const string Pwd = "Demo!2026";

    private async Task<HttpClient> LoginAsync(string email)
    {
        var client = _factory.CreateClient();
        var res = await client.PostAsJsonAsync("/api/v1/auth/login", new { email, password = Pwd });
        res.EnsureSuccessStatusCode();
        var body = await res.Content.ReadFromJsonAsync<LoginBody>();
        Assert.False(string.IsNullOrWhiteSpace(body!.Token));
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", body.Token);
        return client;
    }

    private sealed record LoginBody(string Token);

    // ---- Owner passes everything ----
    [Theory]
    [InlineData("/api/v1/dashboard")]
    [InlineData("/api/v1/reports")]
    [InlineData("/api/v1/messages")]
    [InlineData("/api/v1/appointments")]
    [InlineData("/api/v1/patients")]
    public async Task Owner_Allowed_On_All_Areas(string url)
    {
        var client = await LoginAsync("owner@brightsmile.co.za");
        var res = await client.GetAsync(url);
        Assert.Equal(HttpStatusCode.OK, res.StatusCode);
    }

    [Fact]
    public async Task Owner_Can_Create_Provider()
    {
        var client = await LoginAsync("owner@brightsmile.co.za");
        var res = await client.PostAsJsonAsync("/api/v1/providers",
            new { name = "Dr Test Owner", discipline = "dentist" });
        Assert.Equal(HttpStatusCode.Created, res.StatusCode);
    }

    // ---- Reception: dashboard yes, reports no, settings-write no, diary yes ----
    [Fact]
    public async Task Reception_Dashboard_Ok()
    {
        var client = await LoginAsync("reception@brightsmile.co.za");
        Assert.Equal(HttpStatusCode.OK, (await client.GetAsync("/api/v1/dashboard")).StatusCode);
    }

    [Fact]
    public async Task Reception_Reports_Forbidden_Not_Unauthorized()
    {
        var client = await LoginAsync("reception@brightsmile.co.za");
        var res = await client.GetAsync("/api/v1/reports");
        Assert.Equal(HttpStatusCode.Forbidden, res.StatusCode); // 403, not 401
    }

    [Fact]
    public async Task Reception_Cannot_Create_Provider()
    {
        var client = await LoginAsync("reception@brightsmile.co.za");
        var res = await client.PostAsJsonAsync("/api/v1/providers",
            new { name = "Dr Nope", discipline = "dentist" });
        Assert.Equal(HttpStatusCode.Forbidden, res.StatusCode);
    }

    [Fact]
    public async Task Reception_Diary_Ok()
    {
        var client = await LoginAsync("reception@brightsmile.co.za");
        Assert.Equal(HttpStatusCode.OK, (await client.GetAsync("/api/v1/appointments")).StatusCode);
    }

    // ---- Associate (clinician): dashboard no, reports no, diary/patients/messages yes ----
    [Fact]
    public async Task Associate_Dashboard_Forbidden()
    {
        var client = await LoginAsync("clinician@brightsmile.co.za");
        Assert.Equal(HttpStatusCode.Forbidden, (await client.GetAsync("/api/v1/dashboard")).StatusCode);
    }

    [Fact]
    public async Task Associate_Reports_Forbidden()
    {
        var client = await LoginAsync("clinician@brightsmile.co.za");
        Assert.Equal(HttpStatusCode.Forbidden, (await client.GetAsync("/api/v1/reports")).StatusCode);
    }

    [Theory]
    [InlineData("/api/v1/appointments")]
    [InlineData("/api/v1/patients")]
    [InlineData("/api/v1/messages")]
    public async Task Associate_Allowed_On_Clinical_Areas(string url)
    {
        var client = await LoginAsync("clinician@brightsmile.co.za");
        Assert.Equal(HttpStatusCode.OK, (await client.GetAsync(url)).StatusCode);
    }

    // ---- Supporting GET the Diary depends on must stay open to any authenticated staff ----
    [Fact]
    public async Task Associate_Can_Read_Providers_List()
    {
        var client = await LoginAsync("clinician@brightsmile.co.za");
        Assert.Equal(HttpStatusCode.OK, (await client.GetAsync("/api/v1/providers")).StatusCode);
    }

    // ---- No token => 401 Unauthorized (the [Authorize] gate, distinct from 403) ----
    [Fact]
    public async Task Anonymous_Gets_Unauthorized_Not_Forbidden()
    {
        var client = _factory.CreateClient();
        Assert.Equal(HttpStatusCode.Unauthorized, (await client.GetAsync("/api/v1/dashboard")).StatusCode);
    }
}
