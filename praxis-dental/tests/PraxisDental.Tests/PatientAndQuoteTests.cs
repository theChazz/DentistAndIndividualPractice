using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using PraxisDental.Api.Controllers;
using PraxisDental.Api.Dtos;
using PraxisDental.Data.Entities;
using Claim = System.Security.Claims.Claim;

namespace PraxisDental.Tests;

public class PatientAndQuoteTests
{
    private static ControllerContext Ctx()
    {
        var user = new ClaimsPrincipal(new ClaimsIdentity(new[]
        {
            new Claim(ClaimTypes.Email, "tester@praxisdental.local")
        }, "test"));
        return new ControllerContext { HttpContext = new DefaultHttpContext { User = user } };
    }

    private static PatientsController NewPatients(PraxisDental.Data.PraxisDentalDbContext db) =>
        new(db) { ControllerContext = Ctx() };

    [Fact]
    public async Task CreatePatient_RejectsInvalidSaId()
    {
        using var t = new TestDb();
        var c = NewPatients(t.Db);
        var res = await c.Create(new CreatePatientRequest(
            "Bad", "Id", "0000000000000", null, null, Language.EN, null, null, null, false, null));
        Assert.IsType<BadRequestObjectResult>(res.Result);
        Assert.Empty(t.Db.Patients);
    }

    [Fact]
    public async Task CreatePatient_AllowsValidSaId()
    {
        using var t = new TestDb();
        var c = NewPatients(t.Db);
        var res = await c.Create(new CreatePatientRequest(
            "Thabo", "Mokoena", "9001015800088", null, null, Language.EN, null, null, null, false, null));
        Assert.IsType<CreatedAtActionResult>(res.Result);
        Assert.Single(t.Db.Patients);
    }

    [Fact]
    public async Task CreatePatient_AllowsPassportWithoutIdChecksum()
    {
        using var t = new TestDb();
        var c = NewPatients(t.Db);
        var res = await c.Create(new CreatePatientRequest(
            "Jane", "Visitor", null, "A1234567", null, Language.EN, null, null, null, false, null));
        Assert.IsType<CreatedAtActionResult>(res.Result);
        Assert.Single(t.Db.Patients);
    }

    private static (Guid patientId, ProcedureCode pc) SeedQuoteData(
        PraxisDental.Data.PraxisDentalDbContext db, EligibilityTier tier, string scheme)
    {
        var pc = new ProcedureCode { Code = "8101", Description = "Oral examination" };
        db.ProcedureCodes.Add(pc);
        db.SchemeTariffs.Add(new SchemeTariff
        {
            Scheme = scheme, ProcedureCode = pc, AmountCents = 50000,
            EffectiveDate = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc), Version = "2026.1"
        });
        var patient = new Patient { FirstName = "Q", LastName = "Pat", SaIdNumber = "9001015800088" };
        patient.MedicalAidMemberships.Add(new MedicalAidMembership
        {
            Scheme = scheme, Plan = "Plan", MemberNo = "1", EligibilityTier = tier, IsPrimary = true
        });
        db.Patients.Add(patient);
        db.SaveChanges();
        return (patient.Id, pc);
    }

    [Fact]
    public async Task Quote_T3_ReturnsPointEstimateWithBalance()
    {
        using var t = new TestDb();
        var (patientId, _) = SeedQuoteData(t.Db, EligibilityTier.T3, "Discovery");
        var c = NewPatients(t.Db);

        var res = await c.Quote(patientId, "8101");
        var ok = Assert.IsType<OkObjectResult>(res.Result);
        var q = Assert.IsType<QuoteResponse>(ok.Value);

        Assert.Equal(EligibilityTier.T3, q.Tier);
        Assert.Equal(60000, q.GrossCents);          // 50000 tariff * 1.2 markup
        Assert.Equal(10000, q.EstimateCents);        // co-pay = gross - scheme payment
        Assert.Null(q.RangeLowCents);
        Assert.NotNull(q.BalanceAsAt);
        Assert.Single(q.Lines);
    }

    [Fact]
    public async Task Quote_T1_ReturnsRangeWithoutBalance()
    {
        using var t = new TestDb();
        var (patientId, _) = SeedQuoteData(t.Db, EligibilityTier.T1, "GEMS");
        var c = NewPatients(t.Db);

        var res = await c.Quote(patientId, "8101");
        var ok = Assert.IsType<OkObjectResult>(res.Result);
        var q = Assert.IsType<QuoteResponse>(ok.Value);

        Assert.Equal(EligibilityTier.T1, q.Tier);
        Assert.NotNull(q.RangeLowCents);
        Assert.NotNull(q.RangeHighCents);
        Assert.True(q.RangeLowCents <= q.EstimateCents && q.EstimateCents <= q.RangeHighCents);
        Assert.Null(q.BalanceAsAt);
    }

    [Fact]
    public async Task Quote_UnknownCode_Rejected()
    {
        using var t = new TestDb();
        var (patientId, _) = SeedQuoteData(t.Db, EligibilityTier.T3, "Discovery");
        var c = NewPatients(t.Db);

        var res = await c.Quote(patientId, "9999");
        Assert.IsType<BadRequestObjectResult>(res.Result);
    }
}
