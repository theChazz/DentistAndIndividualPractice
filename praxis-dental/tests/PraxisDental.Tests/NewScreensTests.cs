using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using PraxisDental.Api.Controllers;
using PraxisDental.Api.Dtos;
using PraxisDental.Api.Services;
using PraxisDental.Data;
using PraxisDental.Data.Entities;
using Claim = System.Security.Claims.Claim;

namespace PraxisDental.Tests;

/// <summary>
/// Covers the endpoints the rebuilt SoloCare screens depend on: invoice medical-aid split, the diary
/// next-available helper, the patient-record aggregate and the WhatsApp message store.
/// </summary>
public class NewScreensTests
{
    private static ControllerContext Ctx()
    {
        var user = new ClaimsPrincipal(new ClaimsIdentity(new[]
        {
            new Claim(ClaimTypes.Email, "owner@brightsmile.co.za")
        }, "test"));
        return new ControllerContext { HttpContext = new DefaultHttpContext { User = user } };
    }

    // ---- Invoice medical-aid split ----
    [Fact]
    public async Task Invoice_Get_ReturnsMedicalAidSplit()
    {
        using var t = new TestDb();
        var patient = new Patient { FirstName = "Thabo", LastName = "Nene", SaIdNumber = "9001015800088" };
        t.Db.Patients.Add(patient);
        // R1 160 invoice; scheme settled R740 via EFT remittance; patient portion = R420.
        var inv = new Invoice
        {
            PatientId = patient.Id, InvoiceNumber = "INV-2026-09001",
            Status = InvoiceStatus.PartiallyPaid, TotalCents = 116000, PatientLiabilityCents = 42000
        };
        inv.Lines.Add(new InvoiceLine { Description = "Consultation", Quantity = 1, UnitPriceCents = 52000, LineTotalCents = 52000 });
        inv.Lines.Add(new InvoiceLine { Description = "Scale & polish", Quantity = 1, UnitPriceCents = 64000, LineTotalCents = 64000 });
        inv.Payments.Add(new Payment { Method = PaymentMethod.EFT, State = PaymentState.Confirmed, AmountCents = 74000, ConfirmedUtc = DateTime.UtcNow });
        t.Db.Invoices.Add(inv);
        t.Db.SaveChanges();

        var c = new InvoicesController(t.Db) { ControllerContext = Ctx() };
        var res = await c.Get(inv.Id);
        var ok = Assert.IsType<OkObjectResult>(res.Result);
        var dto = Assert.IsType<InvoiceResponse>(ok.Value);

        Assert.Equal(116000, dto.TotalCents);
        Assert.Equal(74000, dto.SchemePaidCents);
        Assert.Equal(42000, dto.PatientPortionCents);
        Assert.Equal(2, dto.Lines.Count);
    }

    // ---- Diary next-available helper ----
    [Fact]
    public async Task NextAvailable_SkipsBookedSlot_AndReturnsFreeOne()
    {
        using var t = new TestDb();
        var patient = new Patient { FirstName = "P", LastName = "Q", SaIdNumber = "9001015800088" };
        var provider = new Provider { FirstName = "Dr", LastName = "Reddy", PracticeNumber = "0123456", HpcsaNumber = "MP1" };
        var chair = new Chair { Name = "Surgery 1" };
        t.Db.AddRange(patient, provider, chair);
        t.Db.SaveChanges();

        // Book the provider 08:00-08:30 on the search day so the next 30-min slot must be 08:30.
        var from = new DateTime(2026, 6, 22, 8, 0, 0, DateTimeKind.Utc); // a Monday
        t.Db.Appointments.Add(new Appointment
        {
            PatientId = patient.Id, ProviderId = provider.Id, ChairId = chair.Id,
            StartUtc = from, EndUtc = from.AddMinutes(30), Status = AppointmentStatus.Confirmed
        });
        t.Db.SaveChanges();

        var c = new AppointmentsController(t.Db) { ControllerContext = Ctx() };
        var res = await c.NextAvailable(provider.Id, 30, from);
        var ok = Assert.IsType<OkObjectResult>(res.Result);
        var slot = Assert.IsType<NextAvailableResponse>(ok.Value);

        Assert.Equal(from.AddMinutes(30), slot.Start);
        Assert.Equal(from.AddMinutes(60), slot.End);
        Assert.Equal(chair.Id, slot.ChairId);
    }

    // ---- Patient record aggregate ----
    [Fact]
    public async Task PatientRecord_ReturnsConsentBalanceAndHistory()
    {
        using var t = new TestDb();
        var patient = new Patient
        {
            FirstName = "Thabo", LastName = "Nene", SaIdNumber = "9001015800088",
            MobileNumber = "0821234001", Language = Language.ZU
        };
        patient.MedicalAidMemberships.Add(new MedicalAidMembership
        {
            Scheme = "Discovery", Plan = "Classic Smart", MemberNo = "MA90010158",
            EligibilityTier = EligibilityTier.T3, IsPrimary = true
        });
        patient.ConsentRecords.Add(new ConsentRecord { Type = ConsentType.POPIA, Version = "2026.1", GrantedUtc = DateTime.UtcNow.AddMonths(-3) });
        t.Db.Patients.Add(patient);

        // An open invoice (R880) with no payment -> balance R880.
        var inv = new Invoice { PatientId = patient.Id, InvoiceNumber = "INV-2026-09002", Status = InvoiceStatus.Issued, TotalCents = 88000, PatientLiabilityCents = 88000 };
        inv.Lines.Add(new InvoiceLine { Description = "Filling", Quantity = 1, UnitPriceCents = 88000, LineTotalCents = 88000 });
        t.Db.Invoices.Add(inv);
        t.Db.ClinicalNotes.Add(new ClinicalNote { PatientId = patient.Id, AuthorId = Guid.NewGuid(), Text = "Scale & polish done.", AuthoredUtc = DateTime.UtcNow.AddMonths(-3) });
        t.Db.SaveChanges();

        var c = new PatientsController(t.Db) { ControllerContext = Ctx() };
        var res = await c.Record(patient.Id);
        var ok = Assert.IsType<OkObjectResult>(res.Result);
        var rec = Assert.IsType<PatientRecordResponse>(ok.Value);

        Assert.Equal("Thabo Nene", rec.Patient.FullName);
        Assert.NotNull(rec.MedicalAid);
        Assert.Equal("Discovery", rec.MedicalAid!.Scheme);
        Assert.True(rec.Consent.PopiaGranted);
        Assert.Equal("owner@brightsmile.co.za", rec.Consent.LastViewedBy);
        Assert.Equal(88000, rec.BalanceCents);
        Assert.Single(rec.History.Invoices);
        Assert.Single(rec.History.Notes);
    }

    // ---- WhatsApp message store ----
    [Fact]
    public void Messages_List_HasSeededThreads_AndReplyAppends()
    {
        var store = new MessageStore();
        var c = new MessagesController(store) { ControllerContext = Ctx() };

        var listRes = c.List();
        var listOk = Assert.IsType<OkObjectResult>(listRes.Result);
        var threads = Assert.IsAssignableFrom<IEnumerable<ThreadSummaryDto>>(listOk.Value).ToList();
        Assert.True(threads.Count >= 4);
        Assert.Contains(threads, x => x.LastMessage.Contains("move my check-up"));
        Assert.Contains(threads, x => x.LastMessage.Contains("lot of pain"));

        var target = threads.First(x => x.PatientName == "Megan Botha");
        var before = ((ThreadDetailDto)((OkObjectResult)c.Get(target.Id).Result!).Value!).Messages.Count;

        var replyRes = c.Reply(target.Id, new ReplyRequest("Sure Megan, Thursday 11:00 works."));
        var replyOk = Assert.IsType<OkObjectResult>(replyRes.Result);
        var detail = Assert.IsType<ThreadDetailDto>(replyOk.Value);
        Assert.Equal(before + 1, detail.Messages.Count);
        Assert.Equal(MessageStore.FromPractice, detail.Messages[^1].From);
        Assert.Equal("Sent", detail.Messages[^1].Status);
    }

    [Fact]
    public void Messages_Templates_ReturnsQuickReplies()
    {
        var c = new MessagesController(new MessageStore()) { ControllerContext = Ctx() };
        var ok = Assert.IsType<OkObjectResult>(c.Templates().Result);
        var templates = Assert.IsAssignableFrom<IEnumerable<MessageTemplateDto>>(ok.Value).ToList();
        Assert.Contains(templates, x => x.Title == "Booking confirmation");
        Assert.Contains(templates, x => x.Title == "Recall reminder");
    }
}
