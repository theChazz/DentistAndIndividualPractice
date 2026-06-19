using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace PraxisDental.Data;

/// <summary>
/// Design-time factory so `dotnet ef migrations`/`database update` work against this class library
/// without needing a startup host. Uses the default SQLite connection string.
/// </summary>
public class PraxisDentalDbContextFactory : IDesignTimeDbContextFactory<PraxisDentalDbContext>
{
    public PraxisDentalDbContext CreateDbContext(string[] args)
    {
        var optionsBuilder = new DbContextOptionsBuilder<PraxisDentalDbContext>();
        optionsBuilder.UseSqlite(PraxisDentalDbContext.DefaultConnectionString());
        return new PraxisDentalDbContext(optionsBuilder.Options);
    }
}
