using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using PraxisDental.Api.Controllers;
using PraxisDental.Api.Dtos;
using PraxisDental.Api.Services;
using PraxisDental.Data.Entities;
using Claim = System.Security.Claims.Claim;

namespace PraxisDental.Tests;

public class DashboardTests
{
    private static DashboardController NewController(PraxisDental.Data.PraxisDentalDbContext db)
    {
        var user = new ClaimsPrincipal(new ClaimsIdentity(new[]
        {
            new Claim(ClaimTypes.Email, "owner@brightsmile.co.za"),
            new Claim(ClaimTypes.Name, "owner@brightsmile.co.za")
        }, "test"));
        return new DashboardController(db)
        {
            ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext { User = user }
            }
        };
    }

    private static DashboardResponse SeedAndGet(out PraxisDental.Data.PraxisDentalDbContext db, TestDb t)
    {
        db = t.Db;
        SeedData.Initialize(db, new PasswordHasher());
        var controller = NewController(db);
        var result = controller.Get(SeedData.DemoDate).GetAwaiter().GetResult();
        var ok = Assert.IsType<OkObjectResult>(result.Result);
        return Assert.IsType<DashboardResponse>(ok.Value);
    }

    [Fact]
    public void Dashboard_OnDemoDate_IsFullyPopulated()
    {
        using var t = new TestDb();
        var dash = SeedAndGet(out _, t);

        Assert.Equal(SeedData.PracticeName, dash.PracticeName);
        Assert.Equal(SeedData.Branch, dash.Branch);

        // 24 appointments seeded for the demo date.
        Assert.Equal(24, dash.Kpis.TodaysAppointments.Count);
        Assert.True(dash.Kpis.TodaysAppointments.WalkIns >= 1);

        // Live queue is non-empty and carries the in-chair patient.
        Assert.NotEmpty(dash.LiveQueue);
        Assert.Contains(dash.LiveQueue, q => q.Status == "InChair");
        Assert.Contains(dash.LiveQueue, q => q.Status == "WalkIn");

        // Revenue split: both cash-rail and medical-aid (EFT) payments today.
        Assert.True(dash.Kpis.RevenueToday.TotalCents > 0);
        Assert.True(dash.Kpis.RevenueToday.CashCents > 0);
        Assert.True(dash.Kpis.RevenueToday.MedicalAidCents > 0);
        Assert.Equal(
            dash.Kpis.RevenueToday.TotalCents,
            dash.Kpis.RevenueToday.CashCents + dash.Kpis.RevenueToday.MedicalAidCents);

        // Outstanding + short-paid claims.
        Assert.True(dash.Kpis.OutstandingClaims.TotalCents > 0);
        Assert.Equal(2, dash.Kpis.OutstandingClaims.ShortPaidCount);

        // Needs attention contains all three kinds.
        Assert.Contains(dash.NeedsAttention, a => a.Type == "ShortPaidClaim");
        Assert.Contains(dash.NeedsAttention, a => a.Type == "OverdueInvoice");
        Assert.Contains(dash.NeedsAttention, a => a.Type == "RecallDue");

        // WhatsApp inbox + recalls.
        Assert.Equal(3, dash.WhatsappInbox.Count);
        Assert.True(dash.RecallsDue >= 10);

        // Load-shedding banner active (stage 4).
        Assert.NotNull(dash.LoadShedding);
        Assert.Equal(4, dash.LoadShedding!.Stage);

        // Greeting resolves to the signed-in owner's display name.
        Assert.False(string.IsNullOrWhiteSpace(dash.GreetingName));
    }

    [Fact]
    public void LiveQueueItem_HasInitialsAndPayer()
    {
        using var t = new TestDb();
        var dash = SeedAndGet(out _, t);

        var item = dash.LiveQueue[0];
        Assert.False(string.IsNullOrWhiteSpace(item.Initials));
        Assert.False(string.IsNullOrWhiteSpace(item.PatientName));
        Assert.Contains(item.Payer, new[] { "MedicalAid", "Cash" });
        Assert.StartsWith("Dr ", item.Provider);
    }

    [Fact]
    public void Personas_ReturnsFourDemoPersonas()
    {
        Assert.Equal(4, SeedData.Personas.Count);
        Assert.Contains(SeedData.Personas, p => p.Email == "reception@brightsmile.co.za" && p.Role == UserRole.Reception);
        Assert.Contains(SeedData.Personas, p => p.Email == "clinician@brightsmile.co.za" && p.Role == UserRole.Associate);
        Assert.Contains(SeedData.Personas, p => p.Email == "owner@brightsmile.co.za" && p.Role == UserRole.Owner);
        Assert.Contains(SeedData.Personas, p => p.Email == "solo@brightsmile.co.za" && p.Role == UserRole.Owner);
    }
}
