using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using PraxisDental.Api.Services;
using PraxisDental.Data;

namespace PraxisDental.Tests;

/// <summary>
/// Spins up a real (in-memory) SQLite-backed <see cref="PraxisDentalDbContext"/> so unique indexes
/// (e.g. the payment idempotency key) and overlap queries behave exactly as in production.
/// </summary>
public sealed class TestDb : IDisposable
{
    private readonly SqliteConnection _connection;
    public PraxisDentalDbContext Db { get; }

    public TestDb()
    {
        _connection = new SqliteConnection("Data Source=:memory:");
        _connection.Open();
        var options = new DbContextOptionsBuilder<PraxisDentalDbContext>()
            .UseSqlite(_connection)
            .AddInterceptors(new RowVersionInterceptor())
            .Options;
        Db = new ApiDbContext(options);
        Db.Database.EnsureCreated();
    }

    public void Dispose()
    {
        Db.Dispose();
        _connection.Dispose();
    }
}
