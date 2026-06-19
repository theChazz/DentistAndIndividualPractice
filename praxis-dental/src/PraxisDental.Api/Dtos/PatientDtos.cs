using System.ComponentModel.DataAnnotations;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Dtos;

public record MedicalAidMembershipDto(
    Guid? Id,
    [Required] string Scheme,
    string Plan,
    string MemberNo,
    string? DependentCode,
    EligibilityTier EligibilityTier,
    bool IsPrimary);

public record CreatePatientRequest(
    [Required] string FirstName,
    [Required] string LastName,
    string? SaIdNumber,
    string? PassportNumber,
    DateTime? DateOfBirth,
    Language Language,
    string? MobileNumber,
    string? Email,
    string? AddressLine,
    bool IsMinor,
    List<MedicalAidMembershipDto>? MedicalAidMemberships);

public record UpdatePatientRequest(
    [Required] string FirstName,
    [Required] string LastName,
    string? SaIdNumber,
    string? PassportNumber,
    DateTime? DateOfBirth,
    Language Language,
    string? MobileNumber,
    string? Email,
    string? AddressLine,
    bool IsMinor);

public record PatientResponse(
    Guid Id,
    string FirstName,
    string LastName,
    string? SaIdNumber,
    string? PassportNumber,
    DateTime? DateOfBirth,
    Language Language,
    string? MobileNumber,
    string? Email,
    string? AddressLine,
    bool IsMinor,
    DateTime? LastConsultUtc,
    List<MedicalAidMembershipDto> MedicalAidMemberships)
{
    public static PatientResponse From(Patient p) => new(
        p.Id, p.FirstName, p.LastName, p.SaIdNumber, p.PassportNumber, p.DateOfBirth,
        p.Language, p.MobileNumber, p.Email, p.AddressLine, p.IsMinor, p.LastConsultUtc,
        p.MedicalAidMemberships.Select(m => new MedicalAidMembershipDto(
            m.Id, m.Scheme, m.Plan, m.MemberNo, m.DependentCode, m.EligibilityTier, m.IsPrimary)).ToList());
}

/// <summary>Contract shape for the patient list row.</summary>
public record PatientListItem(
    Guid Id,
    string FirstName,
    string LastName,
    string? Phone,
    Language Language,
    string? Scheme)
{
    public static PatientListItem From(Patient p)
    {
        var primary = p.MedicalAidMemberships.FirstOrDefault(m => m.IsPrimary)
                      ?? p.MedicalAidMemberships.FirstOrDefault();
        return new(p.Id, p.FirstName, p.LastName, p.MobileNumber, p.Language, primary?.Scheme);
    }
}

/// <summary>Contract shape for the patient medical-aid block on the detail view.</summary>
public record PatientMedicalAidDto(
    string Scheme,
    string Plan,
    string MemberNumber,
    string? DependantCode,
    EligibilityTier EligibilityTier);

/// <summary>Contract shape for the patient detail view (field names aligned to the frontend).</summary>
public record PatientDetailResponse(
    Guid Id,
    string FirstName,
    string LastName,
    string? Phone,
    Language Language,
    string? SaIdNumber,
    string? Email,
    DateTime? DateOfBirth,
    PatientMedicalAidDto? MedicalAid,
    string[] MedicalAlerts)
{
    public static PatientDetailResponse From(Patient p)
    {
        var primary = p.MedicalAidMemberships.FirstOrDefault(m => m.IsPrimary)
                      ?? p.MedicalAidMemberships.FirstOrDefault();
        PatientMedicalAidDto? aid = primary is null
            ? null
            : new(primary.Scheme, primary.Plan, primary.MemberNo, primary.DependentCode, primary.EligibilityTier);
        return new(p.Id, p.FirstName, p.LastName, p.MobileNumber, p.Language,
            p.SaIdNumber, p.Email, p.DateOfBirth, aid, Array.Empty<string>());
    }
}
