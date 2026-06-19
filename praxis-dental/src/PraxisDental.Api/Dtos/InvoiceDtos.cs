using System.ComponentModel.DataAnnotations;
using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Dtos;

public record CreateInvoiceLine(
    [Required] string Description,
    string? Code,
    [Range(0, long.MaxValue)] long AmountCents);

public record CreateInvoiceRequest(
    [Required] Guid PatientId,
    Guid? AppointmentId,
    [Required, MinLength(1)] List<CreateInvoiceLine> Lines);

/// <summary>An invoice line surfaced to the Payment screen (procedure code only, no diagnosis text).</summary>
public record InvoiceLineDto(
    string Description,
    string? Code,
    int Quantity,
    long UnitPriceCents,
    long LineTotalCents);

public record InvoiceResponse(
    Guid Id,
    string InvoiceNumber,
    Guid PatientId,
    long TotalCents,
    InvoiceStatus Status,
    long SchemePaidCents,
    long PatientPortionCents,
    IReadOnlyList<InvoiceLineDto> Lines)
{
    /// <summary>Lightweight projection (no split) for create/list responses where lines aren't loaded.</summary>
    public static InvoiceResponse From(Invoice i) =>
        new(i.Id, i.InvoiceNumber, i.PatientId, i.TotalCents, i.Status, 0, i.PatientLiabilityCents,
            Array.Empty<InvoiceLineDto>());

    /// <summary>
    /// Full projection for the Payment screen: includes the medical-aid split (scheme paid vs the
    /// patient portion) and the line items. SchemePaid = confirmed EFT remittance from the scheme;
    /// the patient portion is the remainder of the invoice total.
    /// </summary>
    public static InvoiceResponse FromDetailed(Invoice i)
    {
        var schemePaid = i.Payments
            .Where(p => p.State == PaymentState.Confirmed && p.Method == PaymentMethod.EFT)
            .Sum(p => p.AmountCents);
        var patientPortion = Math.Max(0, i.TotalCents - schemePaid);
        var lines = i.Lines
            .Select(l => new InvoiceLineDto(
                l.Description, l.ProcedureCode?.Code, l.Quantity, l.UnitPriceCents, l.LineTotalCents))
            .ToList();
        return new(i.Id, i.InvoiceNumber, i.PatientId, i.TotalCents, i.Status,
            schemePaid, patientPortion, lines);
    }
}
