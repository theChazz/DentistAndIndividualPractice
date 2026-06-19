using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Dtos;

/// <summary>The patient identity block for the record screen.</summary>
public record RecordPatientDto(
    Guid Id,
    string FirstName,
    string LastName,
    string FullName,
    string? SaIdNumber,
    DateTime? DateOfBirth,
    int? Age,
    string? Phone,
    string? Email,
    string? AddressLine,
    Language Language);

/// <summary>Medical-aid summary for the record screen.</summary>
public record RecordMedicalAidDto(string Scheme, string Plan, string MemberNumber, string Status);

/// <summary>POPIA consent block (granted flag + last-viewed audit for the record screen).</summary>
public record RecordConsentDto(
    bool PopiaGranted,
    DateTime? GrantedAtUtc,
    string? LastViewedBy,
    DateTime? LastViewedAtUtc);

/// <summary>A past visit row.</summary>
public record VisitDto(DateTime DateUtc, string Service, string Provider, string Payer, string Status);

/// <summary>An invoice row on the patient record (with the medical-aid split).</summary>
public record RecordInvoiceDto(
    Guid Id,
    string InvoiceNumber,
    DateTime IssuedUtc,
    long TotalCents,
    long SchemePaidCents,
    long PatientPortionCents,
    string Status);

/// <summary>A claim row on the patient record.</summary>
public record RecordClaimDto(
    Guid Id,
    DateTime? SubmittedUtc,
    string Status,
    long ClaimedCents,
    long PaidCents,
    string? ReasonCodes);

/// <summary>An append-only clinical note row.</summary>
public record NoteDto(DateTime AuthoredUtc, string Text);

/// <summary>The full history bundle for the record screen.</summary>
public record RecordHistoryDto(
    IReadOnlyList<VisitDto> Visits,
    IReadOnlyList<RecordInvoiceDto> Invoices,
    IReadOnlyList<RecordClaimDto> Claims,
    IReadOnlyList<NoteDto> Notes);

/// <summary>The patient-record aggregate consumed by the PatientRecord screen.</summary>
public record PatientRecordResponse(
    RecordPatientDto Patient,
    RecordMedicalAidDto? MedicalAid,
    long BalanceCents,
    RecordConsentDto Consent,
    RecordHistoryDto History);
