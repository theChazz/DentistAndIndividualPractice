namespace PraxisDental.Api.Dtos;

/// <summary>A single WhatsApp message within a thread.</summary>
public record MessageDto(string From, string Body, DateTime AtUtc, string Status);

/// <summary>An inbox row (thread summary) for the WhatsApp list.</summary>
public record ThreadSummaryDto(
    Guid Id,
    string PatientName,
    string Initials,
    string Phone,
    string LastMessage,
    DateTime LastAtUtc,
    bool Unread,
    string Channel);

/// <summary>A full thread: the summary fields plus the ordered message list.</summary>
public record ThreadDetailDto(
    Guid Id,
    string PatientName,
    string Initials,
    string Phone,
    string LastMessage,
    DateTime LastAtUtc,
    bool Unread,
    string Channel,
    IReadOnlyList<MessageDto> Messages);

/// <summary>Quick-reply template the practice can drop into the composer.</summary>
public record MessageTemplateDto(string Key, string Title, string Body);

/// <summary>Request body for posting a practice reply to a thread.</summary>
public record ReplyRequest(string Body);
