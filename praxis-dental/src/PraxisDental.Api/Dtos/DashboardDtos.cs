namespace PraxisDental.Api.Dtos;

/// <summary>The front-desk home-screen aggregate for a single day.</summary>
public record DashboardResponse(
    string GreetingName,
    string PracticeName,
    string Branch,
    string DateLabel,
    LoadSheddingDto? LoadShedding,
    KpisDto Kpis,
    IReadOnlyList<QueueItemDto> LiveQueue,
    IReadOnlyList<AttentionItemDto> NeedsAttention,
    IReadOnlyList<WhatsappItemDto> WhatsappInbox,
    int RecallsDue);

public record LoadSheddingDto(bool Active, int Stage, string Window, string Message);

public record KpisDto(
    TodaysAppointmentsDto TodaysAppointments,
    RevenueTodayDto RevenueToday,
    OutstandingClaimsDto OutstandingClaims,
    NoShowRateDto NoShowRate);

public record TodaysAppointmentsDto(int Count, int DeltaVsYesterday, int WalkIns);

public record RevenueTodayDto(long TotalCents, long CashCents, long MedicalAidCents, double DeltaPct);

public record OutstandingClaimsDto(long TotalCents, int ClaimCount, int ShortPaidCount);

public record NoShowRateDto(double Pct, double DeltaPct);

public record QueueItemDto(
    string Time, string PatientName, string Initials, string Procedure,
    string Provider, string Payer, string Status);

public record AttentionItemDto(string Type, string Title, string Detail);

public record WhatsappItemDto(string PatientName, string Initials, string LastMessage, bool Unread);

/// <summary>Login persona offered on the sign-in screen.</summary>
public record PersonaDto(string Email, string DisplayName, string Role);
