using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using PraxisDental.Api.Controllers;
using PraxisDental.Api.Dtos;
using PraxisDental.Data.Entities;
using Claim = System.Security.Claims.Claim;

namespace PraxisDental.Tests;

public class AppointmentBookingTests
{
    private static AppointmentsController NewController(PraxisDental.Data.PraxisDentalDbContext db)
    {
        var user = new ClaimsPrincipal(new ClaimsIdentity(new[]
        {
            new Claim(ClaimTypes.Email, "tester@praxisdental.local")
        }, "test"));
        return new AppointmentsController(db)
        {
            ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext { User = user }
            }
        };
    }

    private static (Guid patient, Guid provider, Guid chair) Seed(PraxisDental.Data.PraxisDentalDbContext db)
    {
        var patient = new Patient { FirstName = "Thabo", LastName = "Mok", SaIdNumber = "9001015800088" };
        var provider = new Provider { FirstName = "Dr", LastName = "Naidoo", PracticeNumber = "0123456", HpcsaNumber = "MP1" };
        var chair = new Chair { Name = "Chair 1" };
        db.AddRange(patient, provider, chair);
        db.SaveChanges();
        return (patient.Id, provider.Id, chair.Id);
    }

    [Fact]
    public async Task Create_RejectsDoubleBooking_ForSameProviderOverlap()
    {
        using var t = new TestDb();
        var (patient, provider, chair) = Seed(t.Db);
        var chair2 = new Chair { Name = "Chair 2" };
        t.Db.Add(chair2);
        t.Db.SaveChanges();

        var c = NewController(t.Db);
        var start = new DateTime(2026, 6, 20, 9, 0, 0, DateTimeKind.Utc);

        var first = await c.Create(new CreateAppointmentRequest(patient, provider, chair, null, start, start.AddMinutes(30), null, null, null));
        Assert.IsType<CreatedAtActionResult>(first.Result);

        // Overlapping slot, same provider but a DIFFERENT chair -> still a provider conflict.
        var second = await c.Create(new CreateAppointmentRequest(patient, provider, chair2.Id, null, start.AddMinutes(15), start.AddMinutes(45), null, null, null));
        Assert.IsType<ConflictObjectResult>(second.Result);
    }

    [Fact]
    public async Task Create_SetsSoftLock_WhenOwnerSupplied()
    {
        using var t = new TestDb();
        var (patient, provider, chair) = Seed(t.Db);
        var c = NewController(t.Db);
        var start = new DateTime(2026, 6, 20, 11, 0, 0, DateTimeKind.Utc);

        var res = await c.Create(new CreateAppointmentRequest(patient, provider, chair, null, start, start.AddMinutes(30), null, "front-desk-1", 5));
        var created = Assert.IsType<CreatedAtActionResult>(res.Result);
        var dto = Assert.IsType<AppointmentResponse>(created.Value);
        Assert.Equal("front-desk-1", dto.SoftLockOwner);
        Assert.NotNull(dto.SoftLockExpiresUtc);
    }

    [Fact]
    public async Task Reschedule_EnforcesCap()
    {
        using var t = new TestDb();
        var (patient, provider, chair) = Seed(t.Db);
        var c = NewController(t.Db);
        var start = new DateTime(2026, 6, 20, 13, 0, 0, DateTimeKind.Utc);

        var created = (CreatedAtActionResult)(await c.Create(
            new CreateAppointmentRequest(patient, provider, chair, null, start, start.AddMinutes(30), null, null, null))).Result!;
        var id = ((AppointmentResponse)created.Value!).Id;

        // Cap is 2: two reschedules allowed, the third rejected.
        var r1 = await c.Reschedule(id, new RescheduleAppointmentRequest(start.AddHours(1), start.AddHours(1).AddMinutes(30), null, null));
        Assert.IsType<OkObjectResult>(r1.Result);
        var r2 = await c.Reschedule(id, new RescheduleAppointmentRequest(start.AddHours(2), start.AddHours(2).AddMinutes(30), null, null));
        Assert.IsType<OkObjectResult>(r2.Result);
        var r3 = await c.Reschedule(id, new RescheduleAppointmentRequest(start.AddHours(3), start.AddHours(3).AddMinutes(30), null, null));
        Assert.IsType<ConflictObjectResult>(r3.Result);
    }
}
