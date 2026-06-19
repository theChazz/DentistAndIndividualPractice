using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using PraxisDental.Api.Controllers;
using PraxisDental.Api.Dtos;
using PraxisDental.Data.Entities;
using Claim = System.Security.Claims.Claim;

namespace PraxisDental.Tests;

public class InvoiceFlowTests
{
    private static ControllerContext Ctx()
    {
        var user = new ClaimsPrincipal(new ClaimsIdentity(new[]
        {
            new Claim(ClaimTypes.Email, "tester@praxisdental.local")
        }, "test"));
        return new ControllerContext { HttpContext = new DefaultHttpContext { User = user } };
    }

    private static Guid SeedPatient(PraxisDental.Data.PraxisDentalDbContext db)
    {
        var p = new Patient { FirstName = "Inv", LastName = "Pat", SaIdNumber = "9001015800088" };
        db.Patients.Add(p);
        db.SaveChanges();
        return p.Id;
    }

    [Fact]
    public async Task CreateInvoice_ThenTakePayment_Succeeds()
    {
        using var t = new TestDb();
        var patientId = SeedPatient(t.Db);

        var invoices = new InvoicesController(t.Db) { ControllerContext = Ctx() };
        var invRes = await invoices.Create(new CreateInvoiceRequest(patientId, null, new()
        {
            new CreateInvoiceLine("Oral examination", "8101", 60000),
            new CreateInvoiceLine("Scaling and polishing", "8201", 64000),
        }));
        var created = Assert.IsType<CreatedAtActionResult>(invRes.Result);
        var inv = Assert.IsType<InvoiceResponse>(created.Value);

        Assert.Equal(124000, inv.TotalCents);
        Assert.Equal(InvoiceStatus.Issued, inv.Status);
        Assert.False(string.IsNullOrWhiteSpace(inv.InvoiceNumber));

        // The payment endpoint is now reachable because an invoice exists.
        var payments = new PaymentsController(t.Db) { ControllerContext = Ctx() };
        var payRes = await payments.Record(new RecordPaymentRequest(
            inv.Id, PaymentMethod.Yoco, 124000, "idem-flow-1", "YOCO-1", PaymentState.Confirmed));
        var payCreated = Assert.IsType<CreatedAtActionResult>(payRes.Result);
        var pay = Assert.IsType<PaymentResponse>(payCreated.Value);
        Assert.Equal(inv.Id, pay.InvoiceId);
        Assert.Equal(124000, pay.AmountCents);
    }

    [Fact]
    public async Task CreateInvoice_UnknownPatient_Rejected()
    {
        using var t = new TestDb();
        var invoices = new InvoicesController(t.Db) { ControllerContext = Ctx() };
        var res = await invoices.Create(new CreateInvoiceRequest(Guid.NewGuid(), null, new()
        {
            new CreateInvoiceLine("X", null, 1000)
        }));
        Assert.IsType<BadRequestObjectResult>(res.Result);
    }
}
