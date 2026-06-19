using PraxisDental.Api.Dtos;

namespace PraxisDental.Api.Services;

/// <summary>
/// In-memory WhatsApp inbox for the demo. No entity exists in the Data project (which is owned by the
/// data-engineer and must not be modified), so threads live in this process-wide singleton. It is seeded
/// with realistic SA threads anchored to the fixed demo date and supports appending practice replies
/// (a simulated send: the reply is marked Sent immediately). Thread-safe for concurrent requests.
/// </summary>
public sealed class MessageStore
{
    public const string ChannelWhatsApp = "WhatsApp";
    public const string FromPatient = "Patient";
    public const string FromPractice = "Practice";

    private readonly object _gate = new();
    private readonly List<Thread> _threads = new();

    private sealed class Thread
    {
        public Guid Id { get; init; } = Guid.NewGuid();
        public required string PatientName { get; init; }
        public required string Phone { get; init; }
        public bool Unread { get; set; }
        public List<MessageDto> Messages { get; } = new();
    }

    public MessageStore()
    {
        // Anchor times to the fixed demo date morning (2026-06-16) so the inbox looks like "this morning".
        var demo = SeedData.DemoDate;
        DateTime At(int h, int m, int dayOffset = 0) =>
            new DateTime(demo.Year, demo.Month, demo.Day, h, m, 0, DateTimeKind.Utc).AddDays(dayOffset);

        // 1) Reschedule request (unread).
        AddSeed("Megan Botha", "0821234004", unread: true, new[]
        {
            (FromPatient,  "Hi, can I move my check-up to Thursday?", At(8, 42), "Read"),
        });

        // 2) Pain / emergency (unread, urgent).
        AddSeed("Sipho Dlamini", "0821234003", unread: true, new[]
        {
            (FromPatient,  "I'm in a lot of pain, can I come in today?", At(8, 10), "Read"),
        });

        // 3) Booking confirmation flow (read).
        AddSeed("Yusuf Patel", "0821234005", unread: false, new[]
        {
            (FromPractice, "Hi Yusuf, confirming your root canal appointment Mon 16 June at 10:30 with Dr Naidoo. Reply YES to confirm.", At(16, 5, -1), "Read"),
            (FromPatient,  "Confirmed for 10:30, thank you", At(16, 22, -1), "Read"),
            (FromPractice, "Lovely, see you then. We'll send a reminder the morning of.", At(16, 24, -1), "Read"),
        });

        // 4) Recall reminder reply (read).
        AddSeed("Naledi Khumalo", "0821234008", unread: false, new[]
        {
            (FromPractice, "Hi Naledi, it's been 6 months since your last visit at Bright Smile Dental. Time for your check-up and clean? Reply to book.", At(9, 0, -1), "Read"),
            (FromPatient,  "Thank you! See you then", At(9, 35, -1), "Read"),
        });

        // 5) Running-late / arrival (read).
        AddSeed("Anika Pretorius", "0821234002", unread: false, new[]
        {
            (FromPatient,  "Running about 10 min late, traffic on the M1, so sorry!", At(8, 25), "Delivered"),
            (FromPractice, "No problem Anika, we'll see you when you arrive. Drive safe.", At(8, 27), "Sent"),
        });

        // 6) Cash payer enquiry about co-payment (read).
        AddSeed("Johan van Wyk", "0821234007", unread: false, new[]
        {
            (FromPatient,  "What will the filling cost? I pay cash.", At(15, 40, -1), "Read"),
            (FromPractice, "Hi Johan, a single-surface filling is R880. We accept Cash, card (Yoco) and SnapScan.", At(15, 52, -1), "Read"),
        });
    }

    private void AddSeed(string name, string phone, bool unread, (string From, string Body, DateTime At, string Status)[] msgs)
    {
        var t = new Thread { PatientName = name, Phone = phone, Unread = unread };
        foreach (var (from, body, at, status) in msgs)
            t.Messages.Add(new MessageDto(from, body, at, status));
        _threads.Add(t);
    }

    public IReadOnlyList<ThreadSummaryDto> ListThreads()
    {
        lock (_gate)
        {
            return _threads
                .OrderByDescending(t => t.Messages.Count == 0 ? DateTime.MinValue : t.Messages[^1].AtUtc)
                .Select(ToSummary)
                .ToList();
        }
    }

    public ThreadDetailDto? GetThread(Guid id)
    {
        lock (_gate)
        {
            var t = _threads.FirstOrDefault(x => x.Id == id);
            if (t is null) return null;
            // Opening a thread clears its unread flag.
            t.Unread = false;
            return ToDetail(t);
        }
    }

    /// <summary>Append a practice reply (simulated send: marked Sent immediately) and return the thread.</summary>
    public ThreadDetailDto? Reply(Guid id, string body)
    {
        lock (_gate)
        {
            var t = _threads.FirstOrDefault(x => x.Id == id);
            if (t is null) return null;
            t.Messages.Add(new MessageDto(FromPractice, body, DateTime.UtcNow, "Sent"));
            t.Unread = false;
            return ToDetail(t);
        }
    }

    private static ThreadSummaryDto ToSummary(Thread t)
    {
        var last = t.Messages.Count == 0 ? null : t.Messages[^1];
        return new ThreadSummaryDto(
            t.Id, t.PatientName, Initials(t.PatientName), t.Phone,
            last?.Body ?? "", last?.AtUtc ?? DateTime.MinValue, t.Unread, ChannelWhatsApp);
    }

    private static ThreadDetailDto ToDetail(Thread t)
    {
        var last = t.Messages.Count == 0 ? null : t.Messages[^1];
        return new ThreadDetailDto(
            t.Id, t.PatientName, Initials(t.PatientName), t.Phone,
            last?.Body ?? "", last?.AtUtc ?? DateTime.MinValue, t.Unread, ChannelWhatsApp,
            t.Messages.ToList());
    }

    public static IReadOnlyList<MessageTemplateDto> Templates() => new[]
    {
        new MessageTemplateDto("booking_confirmation", "Booking confirmation",
            "Hi {name}, confirming your appointment on {date} at {time} with {provider}. Reply YES to confirm. - Bright Smile Dental"),
        new MessageTemplateDto("running_late", "Running late",
            "No problem {name}, we'll see you when you arrive. Drive safe."),
        new MessageTemplateDto("recall_reminder", "Recall reminder",
            "Hi {name}, it's been 6 months since your last visit. Time for your check-up and clean? Reply to book. - Bright Smile Dental"),
        new MessageTemplateDto("reminder", "Appointment reminder",
            "Reminder: you have an appointment tomorrow at {time} with {provider} at Bright Smile Dental, Sandton."),
        new MessageTemplateDto("payment_request", "Payment / quote",
            "Hi {name}, your estimated co-payment is {amount}. We accept Cash, card (Yoco), SnapScan and PayShap."),
    };

    private static string Initials(string fullName)
    {
        var parts = fullName.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length == 0) return "?";
        if (parts.Length == 1) return parts[0][..1].ToUpperInvariant();
        return (parts[0][..1] + parts[^1][..1]).ToUpperInvariant();
    }
}
