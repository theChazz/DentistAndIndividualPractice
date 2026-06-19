using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using PraxisDental.Api.Services;
using PraxisDental.Data;

var builder = WebApplication.CreateBuilder(args);

// ---- MVC controllers (not minimal API) ----
builder.Services.AddControllers()
    .AddJsonOptions(o =>
        o.JsonSerializerOptions.Converters.Add(new System.Text.Json.Serialization.JsonStringEnumConverter()));
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "Praxis Dental API", Version = "v1" });
    var scheme = new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Enter the JWT bearer token (without the 'Bearer ' prefix).",
        Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = "Bearer" }
    };
    c.AddSecurityDefinition("Bearer", scheme);
    c.AddSecurityRequirement(new OpenApiSecurityRequirement { [scheme] = Array.Empty<string>() });
});

// ---- EF Core / SQLite ----
var connectionString = builder.Configuration.GetConnectionString("PraxisDental")
                       ?? PraxisDentalDbContext.DefaultConnectionString();
// Register the API context (client-generated RowVersion) so the published migration applies but
// SQLite inserts still succeed. The base PraxisDentalDbContext ctor takes
// DbContextOptions<PraxisDentalDbContext>, so we build that options type and resolve ApiDbContext
// (the type controllers depend on) from it.
builder.Services.AddScoped(sp =>
{
    var options = new DbContextOptionsBuilder<PraxisDentalDbContext>()
        .UseSqlite(connectionString)
        .AddInterceptors(new RowVersionInterceptor())
        .UseApplicationServiceProvider(sp)
        .Options;
    return new ApiDbContext(options);
});
builder.Services.AddScoped<PraxisDentalDbContext>(sp => sp.GetRequiredService<ApiDbContext>());

// ---- App services ----
builder.Services.AddScoped<ITokenService, TokenService>();
builder.Services.AddSingleton<IPasswordHasher, PasswordHasher>();
// Process-wide WhatsApp inbox (no entity exists; Data project is owned by the data-engineer).
builder.Services.AddSingleton<MessageStore>();

// ---- Global exception handling -> RFC7807 ProblemDetails (no stack traces leaked) ----
builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();

// ---- JWT auth ----
var jwt = builder.Configuration.GetSection("Jwt");
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = jwt["Issuer"],
            ValidAudience = jwt["Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwt["Key"]!)),
            ClockSkew = TimeSpan.FromMinutes(1)
        };
    });
// ---- Authorization policies (RBAC role matrix) ----
// One policy per UI "area". The frontend enforces the SAME matrix; keep these identical.
// Owner + Manager are deliberately members of every area. Matching is CASE-INSENSITIVE to the
// role name: the JWT role claim (ClaimTypes.Role) is compared with OrdinalIgnoreCase so a role
// emitted in any casing still authorises. A denied (authenticated) caller gets 403 Forbidden;
// an unauthenticated caller gets 401 (the [Authorize] gate runs first).
builder.Services.AddAuthorization(options =>
{
    // area -> allowed role names (must match UserRole enum names)
    var areas = new Dictionary<string, string[]>
    {
        ["area:dashboard"] = new[] { "Owner", "Manager", "Reception" },
        ["area:diary"] = new[] { "Owner", "Manager", "Reception", "Associate", "Hygienist", "Assistant" },
        ["area:patients"] = new[] { "Owner", "Manager", "Reception", "Associate", "Hygienist", "Assistant", "InformationOfficer" },
        ["area:payments"] = new[] { "Owner", "Manager", "Reception", "Billing" },
        ["area:messages"] = new[] { "Owner", "Manager", "Reception", "Associate", "Hygienist", "Assistant" },
        ["area:reports"] = new[] { "Owner", "Manager", "Billing", "InformationOfficer" },
        ["area:settings"] = new[] { "Owner", "Manager", "InformationOfficer" }
    };

    foreach (var (policy, roles) in areas)
    {
        var allowed = new HashSet<string>(roles, StringComparer.OrdinalIgnoreCase);
        options.AddPolicy(policy, p => p.RequireAssertion(ctx =>
            ctx.User.Claims.Any(c =>
                (c.Type == System.Security.Claims.ClaimTypes.Role
                 || c.Type == "role"
                 || c.Type == "roles")
                && allowed.Contains(c.Value))));
    }
});

// ---- CORS for the web dev console ----
var webOrigin = builder.Configuration["Cors:WebOrigin"] ?? "http://localhost:5173";
builder.Services.AddCors(o => o.AddPolicy("WebDev", p =>
    p.WithOrigins(webOrigin).AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();

// ---- Migrate + seed on startup ----
using (var scope = app.Services.CreateScope())
{
    // Apply the published migration with the base context it is bound to (the migration carries
    // [DbContext(typeof(PraxisDentalDbContext))], so EF only discovers it under that type).
    var migrateOptions = new DbContextOptionsBuilder<PraxisDentalDbContext>()
        .UseSqlite(connectionString)
        .Options;
    using (var migrationDb = new PraxisDentalDbContext(migrateOptions))
    {
        migrationDb.Database.Migrate();
    }

    // Use the API context (client-generated RowVersion) for all reads/writes incl. seeding.
    var db = scope.ServiceProvider.GetRequiredService<ApiDbContext>();
    var hasher = scope.ServiceProvider.GetRequiredService<IPasswordHasher>();
    SeedData.Initialize(db, hasher);
}

// Global exception handler must run before the rest of the pipeline so any unhandled exception
// (in all environments) is rendered as a generic ProblemDetails, never a leaked stack trace.
app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("WebDev");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

// Diagnostics: deliberately throws so the global exception handler can be proven to return a clean
// ProblemDetails (no stack trace). Requires auth so it is not an anonymous surface.
app.MapGet("/api/v1/diagnostics/boom", [Microsoft.AspNetCore.Authorization.Authorize] () =>
    {
        throw new InvalidOperationException("Forced failure for exception-handler verification.");
    });

app.Run();

/// <summary>Exposed so the integration test host (WebApplicationFactory) can reference the entry point.</summary>
public partial class Program { }
