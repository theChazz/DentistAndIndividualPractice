using PraxisDental.Data.Entities;

namespace PraxisDental.Api.Dtos;

public record QuoteLine(string Code, string Description, long FeeCents);

/// <summary>
/// A real, deterministic medical-aid quote. Gross is the sum of scheme tariffs (or catalogue fees) for
/// the requested codes. The estimate is the patient co-pay (gross minus expected scheme payment).
/// For T1/T2 (limited benefit visibility) a co-pay RANGE is returned with no balance; for T3
/// (benefit-balance visible) a point estimate is returned with the balance as-at timestamp.
/// </summary>
public record QuoteResponse(
    Guid PatientId,
    List<QuoteLine> Lines,
    long GrossCents,
    EligibilityTier Tier,
    long EstimateCents,
    long? RangeLowCents,
    long? RangeHighCents,
    DateTime? BalanceAsAt);
