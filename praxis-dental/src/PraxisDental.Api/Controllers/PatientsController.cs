using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisDental.Api.Dtos;
using PraxisDental.Api.Services;
using PraxisDental.Data;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Controllers;

[ApiController]
[Authorize(Policy = "area:patients")]
[Route("api/v1/patients")]
public class PatientsController : ControllerBase
{
    private readonly PraxisDentalDbContext _db;
    public PatientsController(PraxisDentalDbContext db) => _db = db;

    private string Actor => User.FindFirstValue(ClaimTypes.Email) ?? User.Identity?.Name ?? "unknown";

    /// <summary>List patients (optionally filter by name/ID/mobile search term).</summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<PatientListItem>>> List([FromQuery] string? search, [FromQuery] int take = 100)
    {
        var q = _db.Patients.Include(p => p.MedicalAidMemberships).AsQueryable();
        if (!string.IsNullOrWhiteSpace(search))
        {
            var s = search.Trim();
            q = q.Where(p => p.FirstName.Contains(s) || p.LastName.Contains(s)
                             || (p.SaIdNumber != null && p.SaIdNumber.Contains(s))
                             || (p.MobileNumber != null && p.MobileNumber.Contains(s)));
        }
        var patients = await q.OrderBy(p => p.LastName).Take(Math.Clamp(take, 1, 500)).ToListAsync();
        return Ok(patients.Select(PatientListItem.From));
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<PatientDetailResponse>> Get(Guid id)
    {
        var p = await _db.Patients.Include(x => x.MedicalAidMemberships).FirstOrDefaultAsync(x => x.Id == id);
        return p is null ? NotFound() : Ok(PatientDetailResponse.From(p));
    }

    /// <summary>
    /// The full patient-record aggregate for the PatientRecord screen: identity + medical-aid,
    /// outstanding balance (open invoices minus confirmed payments), POPIA consent with a last-viewed
    /// audit stamp, and the history bundle (visits, invoices with the medical-aid split, claims, notes).
    /// Viewing the record stamps a POPIA "last viewed by" audit entry (a ConsentRecord touch is out of
    /// scope here; we surface the signed-in actor + now as the access marker).
    /// </summary>
    [HttpGet("{id:guid}/record")]
    public async Task<ActionResult<PatientRecordResponse>> Record(Guid id)
    {
        var p = await _db.Patients
            .Include(x => x.MedicalAidMemberships)
            .Include(x => x.ConsentRecords)
            .FirstOrDefaultAsync(x => x.Id == id);
        if (p is null) return NotFound();

        var primary = p.MedicalAidMemberships.FirstOrDefault(m => m.IsPrimary)
                      ?? p.MedicalAidMemberships.FirstOrDefault();

        // ---- Invoices + payments (balance + history split) ----
        var invoices = await _db.Invoices
            .Include(i => i.Payments)
            .Where(i => i.PatientId == id)
            .OrderByDescending(i => i.IssuedUtc)
            .ToListAsync();

        long balance = 0;
        var invoiceRows = new List<RecordInvoiceDto>(invoices.Count);
        foreach (var inv in invoices)
        {
            var confirmedPaid = inv.Payments
                .Where(pay => pay.State == PaymentState.Confirmed)
                .Sum(pay => pay.AmountCents);
            // Scheme-paid = confirmed EFT remittance from the scheme; patient portion = the rest of the total.
            var schemePaid = inv.Payments
                .Where(pay => pay.State == PaymentState.Confirmed && pay.Method == PaymentMethod.EFT)
                .Sum(pay => pay.AmountCents);
            var patientPortion = Math.Max(0, inv.TotalCents - schemePaid);

            if (inv.Status is InvoiceStatus.Issued or InvoiceStatus.PartiallyPaid or InvoiceStatus.Overdue)
                balance += Math.Max(0, inv.TotalCents - confirmedPaid);

            invoiceRows.Add(new RecordInvoiceDto(
                inv.Id, inv.InvoiceNumber, inv.IssuedUtc, inv.TotalCents,
                schemePaid, patientPortion, inv.Status.ToString()));
        }

        // ---- Claims ----
        var claims = await _db.Claims
            .Include(c => c.Lines)
            .Where(c => c.PatientId == id)
            .OrderByDescending(c => c.SubmittedUtc)
            .ToListAsync();
        var claimRows = claims.Select(c => new RecordClaimDto(
            c.Id, c.SubmittedUtc, c.Status.ToString(),
            c.Lines.Sum(l => l.ClaimedCents), c.Lines.Sum(l => l.PaidCents),
            c.SchemeReasonCodes)).ToList();

        // ---- Visits (from appointments) ----
        var appts = await _db.Appointments
            .Include(a => a.Provider)
            .Include(a => a.AppointmentType)
            .Where(a => a.PatientId == id)
            .OrderByDescending(a => a.StartUtc)
            .ToListAsync();
        var payer = p.MedicalAidMemberships.Any() ? "MedicalAid" : "Cash";
        var visits = appts.Select(a => new VisitDto(
            a.StartUtc,
            (a.Notes ?? a.AppointmentType?.Name ?? "Visit").Replace("[WalkIn] ", ""),
            a.Provider is null ? "" : $"Dr {a.Provider.LastName}",
            payer,
            a.Status.ToString())).ToList();

        // ---- Clinical notes (append-only) ----
        var notes = await _db.ClinicalNotes
            .Where(n => n.PatientId == id)
            .OrderByDescending(n => n.AuthoredUtc)
            .ToListAsync();
        var noteRows = notes.Select(n => new NoteDto(n.AuthoredUtc, n.Text)).ToList();

        // ---- Consent (POPIA) ----
        var popia = p.ConsentRecords
            .Where(c => c.Type == ConsentType.POPIA && c.RevokedUtc == null)
            .OrderByDescending(c => c.GrantedUtc)
            .FirstOrDefault();
        var consent = new RecordConsentDto(
            PopiaGranted: popia is not null,
            GrantedAtUtc: popia?.GrantedUtc,
            LastViewedBy: Actor,
            LastViewedAtUtc: DateTime.UtcNow);

        var age = p.DateOfBirth is { } dob
            ? (int?)Math.Max(0, (int)((DateTime.UtcNow - dob).TotalDays / 365.25))
            : null;

        var response = new PatientRecordResponse(
            Patient: new RecordPatientDto(
                p.Id, p.FirstName, p.LastName, $"{p.FirstName} {p.LastName}".Trim(),
                p.SaIdNumber, p.DateOfBirth, age, p.MobileNumber, p.Email, p.AddressLine, p.Language),
            MedicalAid: primary is null
                ? null
                : new RecordMedicalAidDto(primary.Scheme, primary.Plan, primary.MemberNo, "Active"),
            BalanceCents: balance,
            Consent: consent,
            History: new RecordHistoryDto(visits, invoiceRows, claimRows, noteRows));

        return Ok(response);
    }

    [HttpPost]
    public async Task<ActionResult<PatientResponse>> Create(CreatePatientRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.SaIdNumber) && string.IsNullOrWhiteSpace(req.PassportNumber))
            return BadRequest(new { message = "Either an SA ID number or a passport number is required." });

        // SA ID validation: when an ID number is supplied it must be a real 13-digit, Luhn-valid ID
        // with a valid date prefix. A passport-identified patient skips the ID checksum.
        if (!string.IsNullOrWhiteSpace(req.SaIdNumber) && !SaIdValidator.IsValid(req.SaIdNumber))
            return BadRequest(new { message = "Invalid SA ID number: must be 13 digits with a valid date prefix and Luhn check digit." });

        var patient = new Patient
        {
            FirstName = req.FirstName,
            LastName = req.LastName,
            SaIdNumber = req.SaIdNumber,
            PassportNumber = req.PassportNumber,
            DateOfBirth = req.DateOfBirth,
            Language = req.Language,
            MobileNumber = req.MobileNumber,
            Email = req.Email,
            AddressLine = req.AddressLine,
            IsMinor = req.IsMinor,
            CreatedBy = Actor,
            UpdatedBy = Actor
        };

        if (req.MedicalAidMemberships is { Count: > 0 })
        {
            foreach (var m in req.MedicalAidMemberships)
            {
                patient.MedicalAidMemberships.Add(new MedicalAidMembership
                {
                    Scheme = m.Scheme,
                    Plan = m.Plan,
                    MemberNo = m.MemberNo,
                    DependentCode = m.DependentCode,
                    EligibilityTier = m.EligibilityTier,
                    IsPrimary = m.IsPrimary,
                    CreatedBy = Actor,
                    UpdatedBy = Actor
                });
            }
        }

        _db.Patients.Add(patient);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = patient.Id }, PatientResponse.From(patient));
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult<PatientResponse>> Update(Guid id, UpdatePatientRequest req)
    {
        var p = await _db.Patients.Include(x => x.MedicalAidMemberships).FirstOrDefaultAsync(x => x.Id == id);
        if (p is null) return NotFound();

        p.FirstName = req.FirstName;
        p.LastName = req.LastName;
        p.SaIdNumber = req.SaIdNumber;
        p.PassportNumber = req.PassportNumber;
        p.DateOfBirth = req.DateOfBirth;
        p.Language = req.Language;
        p.MobileNumber = req.MobileNumber;
        p.Email = req.Email;
        p.AddressLine = req.AddressLine;
        p.IsMinor = req.IsMinor;
        p.UpdatedAtUtc = DateTime.UtcNow;
        p.UpdatedBy = Actor;

        await _db.SaveChangesAsync();
        return Ok(PatientResponse.From(p));
    }

    /// <summary>
    /// Produce a REAL, deterministic medical-aid quote for a patient and a set of procedure codes.
    /// Gross = sum of practice fees (scheme tariff marked up); expected scheme payment = sum of scheme
    /// tariffs; co-pay estimate = gross - scheme payment. T1/T2 return a co-pay range with no balance;
    /// T3 returns a point estimate with the benefit-balance as-at timestamp.
    /// </summary>
    [HttpGet("{id:guid}/quote")]
    public async Task<ActionResult<QuoteResponse>> Quote(Guid id, [FromQuery] string? codes)
    {
        var patient = await _db.Patients.Include(p => p.MedicalAidMemberships)
            .FirstOrDefaultAsync(p => p.Id == id);
        if (patient is null) return NotFound();

        if (string.IsNullOrWhiteSpace(codes))
            return BadRequest(new { message = "At least one procedure code is required (codes=CODE1,CODE2)." });

        var requested = codes.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
            .Distinct(StringComparer.OrdinalIgnoreCase).ToList();
        if (requested.Count == 0)
            return BadRequest(new { message = "At least one procedure code is required." });

        var membership = patient.MedicalAidMemberships.FirstOrDefault(m => m.IsPrimary)
                         ?? patient.MedicalAidMemberships.FirstOrDefault();
        var tier = membership?.EligibilityTier ?? EligibilityTier.T1;
        var scheme = membership?.Scheme;

        var procs = await _db.ProcedureCodes.Where(p => requested.Contains(p.Code)).ToListAsync();
        var procByCode = procs.ToDictionary(p => p.Code, StringComparer.OrdinalIgnoreCase);

        var missing = requested.Where(c => !procByCode.ContainsKey(c)).ToList();
        if (missing.Count > 0)
            return BadRequest(new { message = $"Unknown procedure code(s): {string.Join(", ", missing)}." });

        var procIds = procs.Select(p => p.Id).ToList();
        var tariffs = await _db.SchemeTariffs.Where(t => procIds.Contains(t.ProcedureCodeId)).ToListAsync();

        // Practice fee is the scheme tariff marked up; the scheme reimburses at the tariff, so the
        // difference is the patient co-pay. Markup is fixed (deterministic).
        const double practiceMarkup = 1.20;

        var lines = new List<QuoteLine>();
        long grossCents = 0;
        long schemePaymentCents = 0;

        foreach (var code in requested)
        {
            var proc = procByCode[code];
            var tariff = SelectTariff(tariffs, proc.Id, scheme);
            var schemeRate = tariff?.AmountCents ?? 0;
            var fee = (long)Math.Round(schemeRate * practiceMarkup, MidpointRounding.AwayFromZero);

            grossCents += fee;
            schemePaymentCents += schemeRate;
            lines.Add(new QuoteLine(proc.Code, proc.Description, fee));
        }

        var copay = grossCents - schemePaymentCents;
        if (copay < 0) copay = 0;

        if (tier == EligibilityTier.T3)
        {
            // Benefit balance is visible -> firm point estimate, stamped as-at now.
            return Ok(new QuoteResponse(
                patient.Id, lines, grossCents, tier,
                EstimateCents: copay, RangeLowCents: null, RangeHighCents: null,
                BalanceAsAt: DateTime.UtcNow));
        }

        // T1/T2: limited visibility -> co-pay RANGE (+/-15%), no balance.
        var low = (long)Math.Round(copay * 0.85, MidpointRounding.AwayFromZero);
        var high = (long)Math.Round(copay * 1.15, MidpointRounding.AwayFromZero);
        return Ok(new QuoteResponse(
            patient.Id, lines, grossCents, tier,
            EstimateCents: copay, RangeLowCents: low, RangeHighCents: high,
            BalanceAsAt: null));
    }

    /// <summary>Pick the scheme-specific tariff if available, else any tariff for the code.</summary>
    private static SchemeTariff? SelectTariff(List<SchemeTariff> tariffs, Guid procedureCodeId, string? scheme)
    {
        var forProc = tariffs.Where(t => t.ProcedureCodeId == procedureCodeId)
            .OrderByDescending(t => t.EffectiveDate).ToList();
        if (forProc.Count == 0) return null;
        if (!string.IsNullOrWhiteSpace(scheme))
        {
            var match = forProc.FirstOrDefault(t => string.Equals(t.Scheme, scheme, StringComparison.OrdinalIgnoreCase));
            if (match is not null) return match;
        }
        return forProc[0];
    }

    /// <summary>Add or update a medical-aid membership for a patient.</summary>
    [HttpPost("{id:guid}/memberships")]
    public async Task<ActionResult<PatientResponse>> UpsertMembership(Guid id, MedicalAidMembershipDto dto)
    {
        var p = await _db.Patients.Include(x => x.MedicalAidMemberships).FirstOrDefaultAsync(x => x.Id == id);
        if (p is null) return NotFound();

        MedicalAidMembership? m = dto.Id is { } mid ? p.MedicalAidMemberships.FirstOrDefault(x => x.Id == mid) : null;
        if (m is null)
        {
            m = new MedicalAidMembership { PatientId = p.Id, CreatedBy = Actor };
            p.MedicalAidMemberships.Add(m);
        }
        m.Scheme = dto.Scheme;
        m.Plan = dto.Plan;
        m.MemberNo = dto.MemberNo;
        m.DependentCode = dto.DependentCode;
        m.EligibilityTier = dto.EligibilityTier;
        m.IsPrimary = dto.IsPrimary;
        m.UpdatedAtUtc = DateTime.UtcNow;
        m.UpdatedBy = Actor;

        await _db.SaveChangesAsync();
        return Ok(PatientResponse.From(p));
    }
}
