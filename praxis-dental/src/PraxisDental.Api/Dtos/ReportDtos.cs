namespace PraxisDental.Api.Dtos;

/// <summary>Per-day revenue split into cash-rail vs medical-aid (EFT remittance) cents.</summary>
public record RevenueByDayDto(string Date, long TotalCents, long CashCents, long MedicalAidCents);

/// <summary>Confirmed-payment totals + count for a single SA payment rail.</summary>
public record PaymentMethodDto(string Method, long TotalCents, int Count);

/// <summary>Booked vs available chair minutes over the window, as a utilisation percentage.</summary>
public record ChairUtilisationDto(string Chair, int BookedMinutes, int AvailableMinutes, double Pct);

/// <summary>No-show rate over the window (percent of scheduled appointments that were no-shows).</summary>
public record NoShowRateDto2(double Pct, int Count);

/// <summary>Recall funnel: patients due, booked back in, and completed (seen again) in the window.</summary>
public record RecallMetricsDto(int Due, int Booked, int Completed);

/// <summary>Reports &amp; analytics aggregate over [from, to] (computed from real appointments/payments).</summary>
public record ReportsResponse(
    string From,
    string To,
    IReadOnlyList<RevenueByDayDto> RevenueByDay,
    IReadOnlyList<PaymentMethodDto> ByPaymentMethod,
    IReadOnlyList<ChairUtilisationDto> ChairUtilisation,
    NoShowRateDto2 NoShowRate,
    RecallMetricsDto RecallMetrics);
