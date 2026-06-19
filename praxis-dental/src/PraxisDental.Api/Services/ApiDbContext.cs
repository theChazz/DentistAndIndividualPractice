using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;
using PraxisDental.Data;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Services;

/// <summary>
/// API-layer context that reuses the canonical <see cref="PraxisDentalDbContext"/> model but flips the
/// <see cref="BaseEntity.RowVersion"/> token from store-generated to client-generated. SQLite has no
/// rowversion generator, so store-generation emits NULL and inserts fail; with
/// <see cref="ValueGenerated.Never"/> the value supplied by <see cref="RowVersionInterceptor"/> is
/// written instead. The column shape (NOT NULL BLOB) is unchanged, so the published migration still
/// applies cleanly. The Data project is not modified.
/// </summary>
public class ApiDbContext : PraxisDentalDbContext
{
    public ApiDbContext(DbContextOptions<PraxisDentalDbContext> options) : base(options)
    {
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        foreach (var entityType in modelBuilder.Model.GetEntityTypes())
        {
            if (!typeof(BaseEntity).IsAssignableFrom(entityType.ClrType))
                continue;

            var prop = entityType.FindProperty(nameof(BaseEntity.RowVersion));
            if (prop is null) continue;

            // Keep it a concurrency token, but let the app supply the value (interceptor stamps it).
            prop.ValueGenerated = ValueGenerated.Never;
            prop.SetBeforeSaveBehavior(PropertySaveBehavior.Save);
            prop.SetAfterSaveBehavior(PropertySaveBehavior.Save);
        }
    }
}
