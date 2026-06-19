using PraxisDental.Data;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Services;

/// <summary>
/// Seeds a rich, realistic South African demo practice ("Bright Smile Dental", Sandton) so the
/// front-desk dashboard looks like a living practice on a Monday morning: ~24 appointments across two
/// dentists for the fixed demo date, a mix of Medical Aid and Cash payers, invoices (incl. overdue and
/// short-paid claims), recalls due and a small WhatsApp inbox.
///
/// All "today" data is anchored to <see cref="DemoDate"/> (a FIXED date) because seeding cannot call
/// DateTime.Now cleanly; the dashboard endpoint defaults to the same date.
/// </summary>
public static class SeedData
{
    // ---- Original bootstrap owner (kept working) ----
    public const string OwnerEmail = "owner@praxisdental.local";
    public const string OwnerPassword = "Owner!2026";

    // ---- Demo practice identity ----
    public const string PracticeName = "Bright Smile Dental";
    public const string Branch = "Sandton";

    // ---- Demo persona password ----
    public const string DemoPassword = "Demo!2026";

    /// <summary>FIXED demo date: a Monday in June 2026. All "today" seed data anchors here.</summary>
    public static readonly DateOnly DemoDate = new(2026, 6, 16);

    /// <summary>UTC midnight of the demo date (StartUtc values are offsets from here).</summary>
    private static DateTime DemoMidnightUtc =>
        new(DemoDate.Year, DemoDate.Month, DemoDate.Day, 0, 0, 0, DateTimeKind.Utc);

    /// <summary>Login personas the UI offers ("sign in as another role").</summary>
    public static readonly IReadOnlyList<(string Email, string DisplayName, UserRole Role)> Personas = new[]
    {
        ("reception@brightsmile.co.za", "Naledi (Reception)", UserRole.Reception),
        ("clinician@brightsmile.co.za", "Dr Reddy (Associate)", UserRole.Associate),
        ("owner@brightsmile.co.za",     "Dr Naidoo (Owner)",   UserRole.Owner),
        ("solo@brightsmile.co.za",      "Dr Pillay (Principal)", UserRole.Owner),
    };

    /// <summary>Seeded WhatsApp inbox surfaced by the dashboard (no entity exists for it).</summary>
    public static readonly IReadOnlyList<(string PatientName, string LastMessage, bool Unread)> WhatsappInbox = new[]
    {
        ("Megan Botha",     "Hi, can I move my check-up to Thursday?", true),
        ("Sipho Dlamini",   "I'm in a lot of pain, can I come in today?", true),
        ("Anika Pretorius", "Thank you! See you at 10:30.", false),
    };

    /// <summary>Seeded load-shedding banner (Eskom stage 4 for the demo).</summary>
    public static readonly (bool Active, int Stage, string Window, string Message) LoadShedding =
    (
        true, 4, "18:00-20:30",
        "Stage 4 load-shedding 18:00-20:30. Card (Yoco) and EFT/PayShap still work on backup power; " +
        "bookings sync automatically when the line returns."
    );

    public static void Initialize(PraxisDentalDbContext db, IPasswordHasher hasher)
    {
        SeedUsers(db, hasher);
        SeedReference(db);
        db.SaveChanges();
        SeedPatientsAppointmentsBilling(db);
    }

    // -------------------------------------------------------------------------------------------
    // Users / personas
    // -------------------------------------------------------------------------------------------
    private static void SeedUsers(PraxisDentalDbContext db, IPasswordHasher hasher)
    {
        if (!db.AppUsers.Any(u => u.Email == OwnerEmail))
        {
            db.AppUsers.Add(new AppUser
            {
                Email = OwnerEmail,
                PasswordHash = hasher.Hash(OwnerPassword),
                Role = UserRole.Owner,
                DisplayName = "Practice Owner",
                IsActive = true
            });
        }

        foreach (var (email, displayName, role) in Personas)
        {
            if (!db.AppUsers.Any(u => u.Email == email))
            {
                db.AppUsers.Add(new AppUser
                {
                    Email = email,
                    PasswordHash = hasher.Hash(DemoPassword),
                    Role = role,
                    DisplayName = displayName,
                    IsActive = true
                });
            }
        }
    }

    // -------------------------------------------------------------------------------------------
    // Reference data (providers, chairs, appointment types, procedure codes + tariffs)
    // -------------------------------------------------------------------------------------------
    private static void SeedReference(PraxisDentalDbContext db)
    {
        if (!db.Providers.Any())
        {
            db.Providers.Add(new Provider
            {
                FirstName = "Priya", LastName = "Reddy",
                ProviderType = ProviderType.Dentist,
                PracticeNumber = "0421234", HpcsaNumber = "MP0421234"
            });
            db.Providers.Add(new Provider
            {
                FirstName = "Ashwin", LastName = "Naidoo",
                ProviderType = ProviderType.Dentist,
                PracticeNumber = "0427788", HpcsaNumber = "MP0427788"
            });
            db.Providers.Add(new Provider
            {
                FirstName = "Sipho", LastName = "Dlamini",
                ProviderType = ProviderType.Hygienist,
                PracticeNumber = "0659911", HpcsaNumber = "OH0659911"
            });
        }

        if (!db.Chairs.Any())
        {
            db.Chairs.Add(new Chair { Name = "Surgery 1" });
            db.Chairs.Add(new Chair { Name = "Surgery 2" });
            db.Chairs.Add(new Chair { Name = "Hygiene Room" });
        }

        if (!db.AppointmentTypes.Any())
        {
            db.AppointmentTypes.Add(new AppointmentType { Name = "Check-up", DefaultDurationMins = 15 });
            db.AppointmentTypes.Add(new AppointmentType { Name = "Cleaning & polish", DefaultDurationMins = 30 });
            db.AppointmentTypes.Add(new AppointmentType { Name = "Filling", DefaultDurationMins = 45 });
            db.AppointmentTypes.Add(new AppointmentType { Name = "Crown prep", DefaultDurationMins = 60 });
            db.AppointmentTypes.Add(new AppointmentType { Name = "Root canal cont.", DefaultDurationMins = 60 });
            db.AppointmentTypes.Add(new AppointmentType { Name = "Emergency - pain", DefaultDurationMins = 30 });
        }

        if (!db.ProcedureCodes.Any())
        {
            var effective = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc);
            var catalogue = new (string Code, string Desc, long Discovery, long Gems)[]
            {
                ("8101", "Oral examination", 52000, 48000),
                ("8104", "Full mouth examination (new patient)", 78000, 72000),
                ("8107", "Intra-oral radiograph (per film)", 21000, 19500),
                ("8201", "Scaling and polishing", 64000, 60000),
                ("8341", "Anterior resin restoration (one surface)", 88000, 82000),
                ("8367", "Posterior resin restoration (two surface)", 132000, 124000),
            };
            foreach (var (code, desc, discovery, gems) in catalogue)
            {
                var pc = new ProcedureCode { Code = code, Description = desc };
                db.ProcedureCodes.Add(pc);
                db.SchemeTariffs.Add(new SchemeTariff
                {
                    Scheme = "Discovery", ProcedureCode = pc, AmountCents = discovery,
                    EffectiveDate = effective, Version = "2026.1"
                });
                db.SchemeTariffs.Add(new SchemeTariff
                {
                    Scheme = "GEMS", ProcedureCode = pc, AmountCents = gems,
                    EffectiveDate = effective, Version = "2026.1"
                });
            }
        }
    }

    // -------------------------------------------------------------------------------------------
    // Patients + appointments + invoices/payments/claims
    // -------------------------------------------------------------------------------------------

    /// <summary>
    /// One demo patient row. <see cref="Scheme"/> null means a Cash payer; otherwise a Medical Aid
    /// membership is attached. <see cref="RecallDue"/> flags a patient whose recall is due.
    /// </summary>
    private sealed record DemoPatient(
        string First, string Last, string SaId, string Mobile, Language Lang,
        string? Scheme, string? Plan, EligibilityTier Tier, bool RecallDue);

    public static void SeedPatientsAppointmentsBilling(PraxisDentalDbContext db)
    {
        if (db.Patients.Any()) return; // already seeded

        // 24 realistic SA patients. Valid 13-digit, Luhn-checked SA IDs.
        var people = new DemoPatient[]
        {
            new("Thabo",   "Nene",      "9001015800088", "0821234001", Language.ZU, "Discovery", "Classic Smart", EligibilityTier.T3, true),
            new("Anika",   "Pretorius", "8505125800086", "0821234002", Language.AF, "Bonitas",  "BonClassic",    EligibilityTier.T2, false),
            new("Sipho",   "Dlamini",   "9203036000084", "0821234003", Language.ZU, null,        null,           EligibilityTier.T1, true),
            new("Megan",   "Botha",     "8811074800083", "0821234004", Language.EN, "Discovery", "Coastal Saver",EligibilityTier.T3, false),
            new("Yusuf",   "Patel",     "7906155000082", "0821234005", Language.EN, "Momentum",  "Custom",       EligibilityTier.T2, true),
            new("Lerato",  "Nkosi",     "9508122100087", "0821234006", Language.ST, "GEMS",      "Beryl",        EligibilityTier.T1, true),
            new("Johan",   "van Wyk",   "8002025009088", "0821234007", Language.AF, null,        null,           EligibilityTier.T1, false),
            new("Naledi",  "Khumalo",   "9407071700085", "0821234008", Language.ZU, "Medshield", "MediValue",    EligibilityTier.T2, true),
            new("Pieter",  "Visser",    "7508115012083", "0821234009", Language.AF, "Discovery", "Classic Comp", EligibilityTier.T3, false),
            new("Zanele",  "Mahlangu",  "9612246000088", "0821234010", Language.ZU, null,        null,           EligibilityTier.T1, true),
            new("Riaan",   "Coetzee",   "8203036100085", "0821234011", Language.AF, "Bonitas",  "Standard",     EligibilityTier.T2, false),
            new("Fatima",  "Cassim",    "9009095700086", "0821234012", Language.EN, "Discovery", "Essential",    EligibilityTier.T3, true),
            new("Bongani", "Zulu",      "8707075800089", "0821234013", Language.ZU, "GEMS",      "Sapphire",     EligibilityTier.T1, false),
            new("Chloe",   "Smith",     "9303034800084", "0821234014", Language.EN, null,        null,           EligibilityTier.T1, true),
            new("Tshepo",  "Molefe",    "8104045009087", "0821234015", Language.ST, "Momentum",  "Incentive",    EligibilityTier.T2, false),
            new("Karabo",  "Sithole",   "9711116100083", "0821234016", Language.ZU, "Discovery", "Classic Smart",EligibilityTier.T3, true),
            new("Elize",   "du Toit",   "7610105008088", "0821234017", Language.AF, null,        null,           EligibilityTier.T1, false),
            new("Mandla",  "Ngcobo",    "8409095800087", "0821234018", Language.ZU, "Bonitas",  "BonComplete",  EligibilityTier.T2, true),
            new("Sarah",   "Adams",     "9105056100089", "0821234019", Language.EN, "Medshield", "MediCore",     EligibilityTier.T2, false),
            new("Themba",  "Mabaso",    "8902026000086", "0821234020", Language.ZU, null,        null,           EligibilityTier.T1, true),
            new("Liesl",   "Fourie",    "9404048800082", "0821234021", Language.AF, "Discovery", "Coastal Core", EligibilityTier.T3, false),
            new("Kabelo",  "Maluleke",  "8308085009086", "0821234022", Language.ST, "GEMS",      "Emerald",      EligibilityTier.T1, true),
            new("Nadia",   "Hassan",    "9206066100087", "0821234023", Language.EN, "Momentum",  "Extender",     EligibilityTier.T2, false),
            new("Werner",  "Botha",     "7903035009082", "0821234024", Language.AF, null,        null,           EligibilityTier.T1, true),
        };

        var patients = new List<Patient>();
        foreach (var dp in people)
        {
            var p = new Patient
            {
                FirstName = dp.First, LastName = dp.Last,
                SaIdNumber = dp.SaId,
                MobileNumber = dp.Mobile,
                Language = dp.Lang,
                Email = $"{dp.First.ToLowerInvariant()}.{dp.Last.ToLowerInvariant().Replace(" ", "")}@example.co.za",
                LastConsultUtc = dp.RecallDue ? DemoMidnightUtc.AddMonths(-7) : DemoMidnightUtc.AddMonths(-2)
            };
            if (dp.Scheme is not null)
            {
                p.MedicalAidMemberships.Add(new MedicalAidMembership
                {
                    Scheme = dp.Scheme, Plan = dp.Plan ?? "Standard",
                    MemberNo = "MA" + dp.SaId[..8], DependentCode = "00",
                    EligibilityTier = dp.Tier, IsPrimary = true
                });
            }
            patients.Add(p);
        }
        db.Patients.AddRange(patients);
        db.SaveChanges();

        var providers = db.Providers.OrderBy(p => p.LastName).ToList(); // Dlamini, Naidoo, Reddy
        var drReddy = providers.First(p => p.LastName == "Reddy");
        var drNaidoo = providers.First(p => p.LastName == "Naidoo");
        var chairs = db.Chairs.OrderBy(c => c.Name).ToList();
        var surgery1 = chairs.First(c => c.Name == "Surgery 1");
        var surgery2 = chairs.First(c => c.Name == "Surgery 2");
        var types = db.AppointmentTypes.ToDictionary(t => t.Name, t => t);

        SeedAppointments(db, patients, drReddy, drNaidoo, surgery1, surgery2, types);
        SeedBilling(db, patients, drReddy, drNaidoo);
        SeedWeekRevenue(db, patients);
        SeedClinicalHistory(db, patients, drReddy, drNaidoo);
    }

    /// <summary>
    /// Spreads confirmed payments across the six days BEFORE the demo date so the Reports screen's
    /// revenueByDay shows a living week (Mon..Sun shape), with a realistic cash-vs-medical-aid mix.
    /// Each entry is a fully-paid invoice dated that day; medical-aid days use the EFT rail.
    /// </summary>
    private static void SeedWeekRevenue(PraxisDentalDbContext db, List<Patient> patients)
    {
        var seq = 100;
        string NextInv() => $"INV-{DemoDate.Year}-{seq++:D5}";

        // (daysBeforeDemo, cashCents, medicalAidCents) — sculpted so the week trends up toward "today".
        var week = new (int DaysBack, long Cash, long Aid)[]
        {
            (6, 520000, 1280000), // Tue
            (5, 410000, 1090000), // Wed
            (4, 640000, 1460000), // Thu
            (3, 380000,  980000), // Fri
            (2, 220000,  410000), // Sat (half day)
            (1,  90000,  120000), // Sun (emergency only)
        };

        foreach (var (daysBack, cash, aid) in week)
        {
            var day = DemoMidnightUtc.AddDays(-daysBack).AddHours(10);
            if (cash > 0)
            {
                var pat = patients[(daysBack * 2) % patients.Count];
                AddPaidInvoice(db, pat, NextInv(), day,
                    new[] { ("Scaling and polishing", "8201", cash) }, PaymentMethod.Cash, day.AddMinutes(30));
            }
            if (aid > 0)
            {
                var pat = patients[(daysBack * 2 + 1) % patients.Count];
                AddPaidInvoice(db, pat, NextInv(), day,
                    new[] { ("Posterior resin restoration", "8367", aid) }, PaymentMethod.EFT, day.AddMinutes(45));
            }
        }
        db.SaveChanges();
    }

    /// <summary>
    /// Adds POPIA consent + a couple of append-only clinical notes and a billed visit history for the
    /// first patient (Thabo Nene) so the PatientRecord screen has a populated record.
    /// </summary>
    private static void SeedClinicalHistory(
        PraxisDentalDbContext db, List<Patient> patients, Provider drReddy, Provider drNaidoo)
    {
        var thabo = patients[0];

        if (!db.ConsentRecords.Any(c => c.PatientId == thabo.Id))
        {
            db.ConsentRecords.Add(new ConsentRecord
            {
                PatientId = thabo.Id, Type = ConsentType.POPIA, Version = "2026.1",
                Language = thabo.Language, GrantedUtc = DemoMidnightUtc.AddMonths(-3)
            });
            db.ConsentRecords.Add(new ConsentRecord
            {
                PatientId = thabo.Id, Type = ConsentType.MarketingWhatsApp, Version = "2026.1",
                Language = thabo.Language, GrantedUtc = DemoMidnightUtc.AddMonths(-3)
            });
        }

        if (!db.ClinicalNotes.Any(n => n.PatientId == thabo.Id))
        {
            db.ClinicalNotes.Add(new ClinicalNote
            {
                PatientId = thabo.Id, AuthorId = drReddy.Id,
                Text = "Scale & polish completed. Mild gingivitis lower anteriors; oral hygiene advice given. Recall 6 months.",
                AuthoredUtc = DemoMidnightUtc.AddMonths(-3)
            });
            db.ClinicalNotes.Add(new ClinicalNote
            {
                PatientId = thabo.Id, AuthorId = drReddy.Id,
                Text = "Two-surface composite restoration 36 (MO). LA 1 cart Lignospan. Tolerated well. No complications.",
                AuthoredUtc = DemoMidnightUtc.AddMonths(-6)
            });
            db.ClinicalNotes.Add(new ClinicalNote
            {
                PatientId = thabo.Id, AuthorId = drNaidoo.Id,
                Text = "New-patient full mouth exam + bitewings. NAD apart from 36. Allergy noted: Penicillin.",
                AuthoredUtc = DemoMidnightUtc.AddMonths(-12)
            });
        }

        // Past, paid visit history (appointments already 'completed' on prior dates).
        if (!db.Appointments.Any(a => a.PatientId == thabo.Id && a.Status == AppointmentStatus.Completed))
        {
            var checkupType = db.AppointmentTypes.First(t => t.Name == "Check-up");
            var cleanType = db.AppointmentTypes.First(t => t.Name == "Cleaning & polish");
            var surgery1 = db.Chairs.First(c => c.Name == "Surgery 1");

            db.Appointments.Add(new Appointment
            {
                PatientId = thabo.Id, ProviderId = drReddy.Id, ChairId = surgery1.Id,
                AppointmentTypeId = cleanType.Id,
                StartUtc = DemoMidnightUtc.AddMonths(-3).AddHours(9),
                EndUtc = DemoMidnightUtc.AddMonths(-3).AddHours(9).AddMinutes(30),
                Status = AppointmentStatus.Completed, Notes = "Cleaning & polish"
            });
            db.Appointments.Add(new Appointment
            {
                PatientId = thabo.Id, ProviderId = drNaidoo.Id, ChairId = surgery1.Id,
                AppointmentTypeId = checkupType.Id,
                StartUtc = DemoMidnightUtc.AddMonths(-12).AddHours(11),
                EndUtc = DemoMidnightUtc.AddMonths(-12).AddHours(11).AddMinutes(15),
                Status = AppointmentStatus.Completed, Notes = "Check-up & x-ray"
            });

            // A billed, medical-aid-split invoice for Thabo so the Payment screen has a split to show.
            AddSplitInvoice(db, thabo, $"INV-{DemoDate.Year}-00200", DemoMidnightUtc.AddMonths(-3),
                new[] { ("Oral examination", "8101", 52000L), ("Scaling and polishing", "8201", 64000L) },
                schemeEftCents: 74000);
        }

        db.SaveChanges();
    }

    /// <summary>
    /// A part-paid invoice where the scheme settled part via EFT (medical-aid split). The remaining
    /// total minus the EFT remittance is the patient portion the Payment screen shows as "you pay".
    /// </summary>
    private static void AddSplitInvoice(
        PraxisDentalDbContext db, Patient patient, string invNo, DateTime issuedUtc,
        (string Desc, string Code, long Cents)[] lines, long schemeEftCents)
    {
        var procByCode = db.ProcedureCodes.ToDictionary(p => p.Code, p => p);
        long total = 0;
        var inv = new Invoice
        {
            PatientId = patient.Id, InvoiceNumber = invNo,
            Status = InvoiceStatus.PartiallyPaid, IssuedUtc = issuedUtc
        };
        foreach (var (desc, code, cents) in lines)
        {
            inv.Lines.Add(new InvoiceLine
            {
                Description = desc,
                ProcedureCodeId = procByCode.TryGetValue(code, out var pc) ? pc.Id : null,
                Quantity = 1, UnitPriceCents = cents, LineTotalCents = cents
            });
            total += cents;
        }
        inv.TotalCents = total;
        inv.PatientLiabilityCents = Math.Max(0, total - schemeEftCents);
        inv.Payments.Add(new Payment
        {
            Method = PaymentMethod.EFT, State = PaymentState.Confirmed,
            AmountCents = schemeEftCents, ConfirmedUtc = issuedUtc.AddDays(4),
            GatewayRef = "Discovery-REMIT-" + invNo
        });
        db.Invoices.Add(inv);
    }

    /// <summary>
    /// Schedules ~24 appointments on the demo date across the two dentists with varied statuses.
    /// We encode "walk-in" via a "[WalkIn]" marker on Notes (the status enum has no WalkIn). The Notes
    /// also carry the human procedure label so the dashboard live-queue can show it.
    /// </summary>
    private static void SeedAppointments(
        PraxisDentalDbContext db, List<Patient> patients, Provider drReddy, Provider drNaidoo,
        Chair surgery1, Chair surgery2, Dictionary<string, AppointmentType> types)
    {
        // (patientIndex, startHour, startMin, durMins, typeName, status, walkIn)
        var schedule = new (int Pi, int H, int M, int Dur, string Type, AppointmentStatus Status, bool WalkIn)[]
        {
            // Dr Reddy — Surgery 1
            (0,  8,  0, 30, "Cleaning & polish",  AppointmentStatus.InProgress, false), // Thabo - in chair
            (1,  8, 30, 15, "Check-up",           AppointmentStatus.Arrived,    false), // Anika - arrived
            (2,  9,  0, 30, "Emergency - pain",   AppointmentStatus.Arrived,    true),  // Sipho - walk-in pain
            (3,  9, 30, 45, "Filling",            AppointmentStatus.Confirmed,  false), // Megan
            (4, 10, 30, 60, "Crown prep",         AppointmentStatus.Confirmed,  false), // Yusuf
            (5, 11, 30, 60, "Root canal cont.",   AppointmentStatus.Confirmed,  false), // Lerato
            (6, 12, 30, 15, "Check-up",           AppointmentStatus.Booked,     false), // Johan
            (7, 13, 30, 45, "Filling",            AppointmentStatus.Confirmed,  false), // Naledi
            (8, 14, 30, 30, "Cleaning & polish",  AppointmentStatus.Booked,     false), // Pieter
            (9, 15,  0, 30, "Emergency - pain",   AppointmentStatus.Confirmed,  true),  // Zanele - walk-in
            (10,15, 30, 15, "Check-up",           AppointmentStatus.Booked,     false), // Riaan
            (11,16,  0, 45, "Filling",            AppointmentStatus.Confirmed,  false), // Fatima

            // Dr Naidoo — Surgery 2
            (12, 8,  0, 60, "Crown prep",         AppointmentStatus.InProgress, false), // Bongani - in chair
            (13, 9,  0, 30, "Cleaning & polish",  AppointmentStatus.Arrived,    false), // Chloe - arrived
            (14, 9, 30, 15, "Check-up",           AppointmentStatus.Confirmed,  false), // Tshepo
            (15,10,  0, 30, "Cleaning & polish",  AppointmentStatus.Confirmed,  false), // Karabo
            (16,10, 30, 60, "Root canal cont.",   AppointmentStatus.Confirmed,  false), // Elize
            (17,11, 30, 45, "Filling",            AppointmentStatus.Confirmed,  false), // Mandla
            (18,12, 30, 15, "Check-up",           AppointmentStatus.Booked,     false), // Sarah
            (19,13, 30, 30, "Emergency - pain",   AppointmentStatus.Arrived,    true),  // Themba - walk-in
            (20,14,  0, 60, "Crown prep",         AppointmentStatus.Confirmed,  false), // Liesl
            (21,15,  0, 30, "Cleaning & polish",  AppointmentStatus.Booked,     false), // Kabelo
            (22,15, 30, 15, "Check-up",           AppointmentStatus.Confirmed,  false), // Nadia
            (23,16,  0, 30, "Emergency - pain",   AppointmentStatus.NoShow,     false), // Werner - no show
        };

        var appts = new List<Appointment>();
        for (var i = 0; i < schedule.Length; i++)
        {
            var s = schedule[i];
            var reddy = i < 12;
            var start = DemoMidnightUtc.AddHours(s.H).AddMinutes(s.M);
            var notes = (s.WalkIn ? "[WalkIn] " : "") + s.Type;
            appts.Add(new Appointment
            {
                PatientId = patients[s.Pi].Id,
                ProviderId = reddy ? drReddy.Id : drNaidoo.Id,
                ChairId = reddy ? surgery1.Id : surgery2.Id,
                AppointmentTypeId = types[s.Type].Id,
                StartUtc = start,
                EndUtc = start.AddMinutes(s.Dur),
                Status = s.Status,
                NoShowFlag = s.Status == AppointmentStatus.NoShow,
                NoShowMarkedUtc = s.Status == AppointmentStatus.NoShow ? start.AddMinutes(15) : null,
                Notes = notes
            });
        }

        // A couple of no-shows on the PRIOR day so the no-show rate + delta is non-trivial.
        var yesterday = DemoMidnightUtc.AddDays(-1);
        appts.Add(new Appointment
        {
            PatientId = patients[2].Id, ProviderId = drReddy.Id, ChairId = surgery1.Id,
            AppointmentTypeId = types["Check-up"].Id,
            StartUtc = yesterday.AddHours(9), EndUtc = yesterday.AddHours(9).AddMinutes(15),
            Status = AppointmentStatus.Completed, Notes = "Check-up"
        });
        appts.Add(new Appointment
        {
            PatientId = patients[5].Id, ProviderId = drNaidoo.Id, ChairId = surgery2.Id,
            AppointmentTypeId = types["Filling"].Id,
            StartUtc = yesterday.AddHours(10), EndUtc = yesterday.AddHours(10).AddMinutes(45),
            Status = AppointmentStatus.NoShow, NoShowFlag = true,
            NoShowMarkedUtc = yesterday.AddHours(10).AddMinutes(15), Notes = "Filling"
        });

        db.Appointments.AddRange(appts);
        db.SaveChanges();
    }

    /// <summary>
    /// Seeds today's revenue (payments split cash vs medical-aid), outstanding/overdue invoices, and a
    /// couple of short-paid Discovery claims so the dashboard KPIs + needs-attention list are populated.
    /// </summary>
    private static void SeedBilling(
        PraxisDentalDbContext db, List<Patient> patients, Provider drReddy, Provider drNaidoo)
    {
        var procByCode = db.ProcedureCodes.ToDictionary(p => p.Code, p => p);
        var todayUtc = DemoMidnightUtc.AddHours(8);
        var seq = 1;
        string NextInv() => $"INV-{DemoDate.Year}-{seq++:D5}";

        // ---- PAID TODAY (cash rails) ----
        AddPaidInvoice(db, patients[2], NextInv(), todayUtc.AddHours(1),
            new[] { ("Emergency exam", "8101", 52000L), ("Intra-oral radiograph", "8107", 21000L) },
            PaymentMethod.Cash, todayUtc.AddHours(1).AddMinutes(20));

        AddPaidInvoice(db, patients[6], NextInv(), todayUtc.AddHours(2),
            new[] { ("Check-up", "8101", 52000L) },
            PaymentMethod.Yoco, todayUtc.AddHours(2).AddMinutes(10));

        AddPaidInvoice(db, patients[9], NextInv(), todayUtc.AddMinutes(30),
            new[] { ("Emergency exam", "8101", 52000L), ("Anterior resin restoration", "8341", 88000L) },
            PaymentMethod.SnapScan, todayUtc.AddHours(1));

        // ---- PAID TODAY (medical-aid rail: EFT remittance from scheme) ----
        AddPaidInvoice(db, patients[0], NextInv(), todayUtc,
            new[] { ("Scaling and polishing", "8201", 64000L) },
            PaymentMethod.EFT, todayUtc.AddMinutes(45));

        AddPaidInvoice(db, patients[12], NextInv(), todayUtc,
            new[] { ("Crown prep", "8367", 132000L) },
            PaymentMethod.EFT, todayUtc.AddHours(1).AddMinutes(30));

        // ---- OUTSTANDING / OVERDUE (no payment) ----
        AddOpenInvoice(db, patients[4], NextInv(), DemoMidnightUtc.AddDays(-40), InvoiceStatus.Overdue,
            new[] { ("Crown prep", "8367", 132000L), ("Intra-oral radiograph", "8107", 21000L) });

        AddOpenInvoice(db, patients[16], NextInv(), DemoMidnightUtc.AddDays(-55), InvoiceStatus.Overdue,
            new[] { ("Posterior resin restoration", "8367", 132000L) });

        AddOpenInvoice(db, patients[8], NextInv(), DemoMidnightUtc.AddDays(-12), InvoiceStatus.Issued,
            new[] { ("Filling", "8341", 88000L) });

        // ---- SHORT-PAID DISCOVERY CLAIMS ----
        // Discovery short-paid R4 220 on Megan's crown work.
        AddShortPaidClaim(db, patients[3], drReddy, NextInv(), DemoMidnightUtc.AddDays(-9),
            claimedCents: 132000, paidCents: 89800, scheme: "Discovery", reason: "Tariff 8367 reduced to plan rate");

        // A second, smaller short-pay so shortPaidCount = 2.
        AddShortPaidClaim(db, patients[11], drNaidoo, NextInv(), DemoMidnightUtc.AddDays(-5),
            claimedCents: 88000, paidCents: 71500, scheme: "Discovery", reason: "Co-payment applied");

        db.SaveChanges();
    }

    private static void AddPaidInvoice(
        PraxisDentalDbContext db, Patient patient, string invNo, DateTime issuedUtc,
        (string Desc, string Code, long Cents)[] lines, PaymentMethod method, DateTime paidUtc)
    {
        var procByCode = db.ProcedureCodes.ToDictionary(p => p.Code, p => p);
        long total = 0;
        var inv = new Invoice
        {
            PatientId = patient.Id, InvoiceNumber = invNo,
            Status = InvoiceStatus.Paid, IssuedUtc = issuedUtc
        };
        foreach (var (desc, code, cents) in lines)
        {
            inv.Lines.Add(new InvoiceLine
            {
                Description = desc,
                ProcedureCodeId = procByCode.TryGetValue(code, out var pc) ? pc.Id : null,
                Quantity = 1, UnitPriceCents = cents, LineTotalCents = cents
            });
            total += cents;
        }
        inv.TotalCents = total;
        inv.PatientLiabilityCents = total;
        inv.Payments.Add(new Payment
        {
            Method = method, State = PaymentState.Confirmed,
            AmountCents = total, ConfirmedUtc = paidUtc,
            GatewayRef = method + "-" + invNo
        });
        db.Invoices.Add(inv);
    }

    private static void AddOpenInvoice(
        PraxisDentalDbContext db, Patient patient, string invNo, DateTime issuedUtc,
        InvoiceStatus status, (string Desc, string Code, long Cents)[] lines)
    {
        var procByCode = db.ProcedureCodes.ToDictionary(p => p.Code, p => p);
        long total = 0;
        var inv = new Invoice
        {
            PatientId = patient.Id, InvoiceNumber = invNo,
            Status = status, IssuedUtc = issuedUtc
        };
        foreach (var (desc, code, cents) in lines)
        {
            inv.Lines.Add(new InvoiceLine
            {
                Description = desc,
                ProcedureCodeId = procByCode.TryGetValue(code, out var pc) ? pc.Id : null,
                Quantity = 1, UnitPriceCents = cents, LineTotalCents = cents
            });
            total += cents;
        }
        inv.TotalCents = total;
        inv.PatientLiabilityCents = total;
        db.Invoices.Add(inv);
    }

    /// <summary>
    /// A medical-aid claim the scheme short-paid: a ShortPaid claim + an invoice whose remaining balance
    /// (claimed minus paid) is still owed. The unpaid shortfall feeds outstanding-claims + needs-attention.
    /// </summary>
    private static void AddShortPaidClaim(
        PraxisDentalDbContext db, Patient patient, Provider provider, string invNo,
        DateTime issuedUtc, long claimedCents, long paidCents, string scheme, string reason)
    {
        var procByCode = db.ProcedureCodes.ToDictionary(p => p.Code, p => p);
        var membership = db.MedicalAidMemberships.FirstOrDefault(m => m.PatientId == patient.Id);
        var crownProc = procByCode["8367"];

        var claim = new Claim
        {
            PatientId = patient.Id, ProviderId = provider.Id,
            MedicalAidMembershipId = membership?.Id,
            Status = ClaimStatus.ShortPaid,
            SchemeReasonCodes = reason,
            SubmittedUtc = issuedUtc,
            SwitchRef = "SW-" + invNo
        };
        claim.Lines.Add(new ClaimLine
        {
            ProcedureCodeId = crownProc.Id,
            ClaimedCents = claimedCents, PaidCents = paidCents,
            ReasonCode = reason
        });
        db.Claims.Add(claim);

        var inv = new Invoice
        {
            PatientId = patient.Id, Claim = claim, InvoiceNumber = invNo,
            Status = InvoiceStatus.PartiallyPaid, IssuedUtc = issuedUtc,
            TotalCents = claimedCents, PatientLiabilityCents = claimedCents - paidCents
        };
        inv.Lines.Add(new InvoiceLine
        {
            Description = "Crown / restoration",
            ProcedureCodeId = crownProc.Id,
            Quantity = 1, UnitPriceCents = claimedCents, LineTotalCents = claimedCents
        });
        // The scheme paid part of it (medical-aid EFT remittance).
        inv.Payments.Add(new Payment
        {
            Method = PaymentMethod.EFT, State = PaymentState.Confirmed,
            AmountCents = paidCents, ConfirmedUtc = issuedUtc.AddDays(3),
            GatewayRef = scheme + "-REMIT-" + invNo
        });
        db.Invoices.Add(inv);
    }
}
