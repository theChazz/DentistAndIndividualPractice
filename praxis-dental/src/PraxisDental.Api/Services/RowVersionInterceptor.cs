using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Services;

/// <summary>
/// SQLite has no native rowversion generator, yet the model marks <see cref="BaseEntity.RowVersion"/>
/// as a store-generated concurrency token (a NOT NULL BLOB). Without a value EF emits NULL and the
/// insert fails. This interceptor stamps a fresh token on every added/modified entity so inserts
/// succeed and optimistic-concurrency conflict detection still changes the token on each write.
/// </summary>
public sealed class RowVersionInterceptor : SaveChangesInterceptor
{
    public override InterceptionResult<int> SavingChanges(DbContextEventData eventData, InterceptionResult<int> result)
    {
        Stamp(eventData.Context);
        return base.SavingChanges(eventData, result);
    }

    public override ValueTask<InterceptionResult<int>> SavingChangesAsync(
        DbContextEventData eventData, InterceptionResult<int> result, CancellationToken cancellationToken = default)
    {
        Stamp(eventData.Context);
        return base.SavingChangesAsync(eventData, result, cancellationToken);
    }

    private static void Stamp(DbContext? context)
    {
        if (context is null) return;
        foreach (var entry in context.ChangeTracker.Entries<BaseEntity>())
        {
            if (entry.State is EntityState.Added or EntityState.Modified)
                entry.Entity.RowVersion = Guid.NewGuid().ToByteArray();
        }
    }
}
