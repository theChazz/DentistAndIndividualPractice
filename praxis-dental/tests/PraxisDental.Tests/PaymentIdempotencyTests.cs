using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using PraxisDental.Api.Controllers;
using PraxisDental.Api.Dtos;
using PraxisDental.Data.Entities;
using Claim = System.Security.Claims.Claim;

namespace PraxisDental.Tests;

public class PaymentIdempotencyTests
{
    private static PaymentsController NewController(PraxisDental.Data.PraxisDentalDbContext db)
    {
        var user = new ClaimsPrincipal(new ClaimsIdentity(new[]
        {
            new Claim(ClaimTypes.Email, "tester@praxisdental.local")
        }, "test"));
        return new PaymentsController(db)
        {
            ControllerContext = new ControllerContext { HttpContext = new DefaultHttpContext { User = user } }
        };
    }

    private static Guid SeedInvoice(PraxisDental.Data.PraxisDentalDbContext db)
    {
        var patient = new Patient { FirstName = "Lebo", LastName = "Khumalo", SaIdNumber = "8505125800086" };
        var invoice = new Invoice { Patient = patient, InvoiceNumber = "INV-0001", TotalCents = 150000, PatientLiabilityCents = 150000 };
        db.AddRange(patient, invoice);
        db.SaveChanges();
        return invoice.Id;
    }

    [Fact]
    public async Task Record_WithDuplicateKey_DoesNotDoubleCharge()
    {
        using var t = new TestDb();
        var invoiceId = SeedInvoice(t.Db);
        var c = NewController(t.Db);

        var req = new RecordPaymentRequest(invoiceId, PaymentMethod.Yoco, 150000, "idem-key-123", "YOCO-REF-1", PaymentState.Confirmed);

        var first = await c.Record(req);
        var created = Assert.IsType<CreatedAtActionResult>(first.Result);
        var firstDto = Assert.IsType<PaymentResponse>(created.Value);

        // Retry with the SAME idempotency key (e.g. after a load-shedding reconnect).
        var second = await c.Record(req);
        var ok = Assert.IsType<OkObjectResult>(second.Result);
        var secondDto = Assert.IsType<PaymentResponse>(ok.Value);

        Assert.Equal(firstDto.Id, secondDto.Id);
        Assert.Single(t.Db.Payments);
        Assert.Equal(150000, t.Db.Payments.Single().AmountCents);
    }

    [Fact]
    public async Task Record_ExposesPaymentState()
    {
        using var t = new TestDb();
        var invoiceId = SeedInvoice(t.Db);
        var c = NewController(t.Db);

        var res = await c.Record(new RecordPaymentRequest(invoiceId, PaymentMethod.SnapScan, 5000, "idem-pending-1", null, PaymentState.Pending));
        var created = Assert.IsType<CreatedAtActionResult>(res.Result);
        var dto = Assert.IsType<PaymentResponse>(created.Value);
        Assert.Equal(PaymentState.Pending, dto.State);
        Assert.Null(dto.ConfirmedUtc);
    }
}
