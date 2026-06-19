using System.ComponentModel.DataAnnotations;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Dtos;

public record CaptureConsentRequest(
    [Required] Guid PatientId,
    [Required] ConsentType Type,
    [Required] string Version,
    Language Language = Language.EN);

public record ConsentResponse(
    Guid Id,
    Guid PatientId,
    ConsentType Type,
    string Version,
    Language Language,
    DateTime GrantedUtc,
    DateTime? RevokedUtc)
{
    public static ConsentResponse From(ConsentRecord c) => new(
        c.Id, c.PatientId, c.Type, c.Version, c.Language, c.GrantedUtc, c.RevokedUtc);
}
