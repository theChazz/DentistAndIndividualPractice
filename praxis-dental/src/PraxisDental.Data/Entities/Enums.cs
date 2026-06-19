namespace PraxisDental.Data.Entities;

/// <summary>Offline-first sync state for every row (local UUID + timestamp + sync-state).</summary>
public enum SyncState
{
    Synced = 0,
    PendingPush = 1,
    Conflict = 2
}

/// <summary>Patient communication / consent language (POPIA: consent in an un-selected language is invalid).</summary>
public enum Language
{
    EN = 0,
    AF = 1,
    ZU = 2,
    XH = 3,
    ST = 4
}

/// <summary>Eligibility tier surfaced per patient/scheme (T1 membership-only, T2 eligibility+status, T3 benefit-balance-available).</summary>
public enum EligibilityTier
{
    T1 = 1,
    T2 = 2,
    T3 = 3
}

/// <summary>Provider kind — hygienists and specialists bill under their own practice numbers.</summary>
public enum ProviderType
{
    Dentist = 0,
    Hygienist = 1,
    Specialist = 2
}

/// <summary>Appointment lifecycle including the pre-auth deferral branch.</summary>
public enum AppointmentStatus
{
    Booked = 0,
    Confirmed = 1,
    Arrived = 2,
    InProgress = 3,
    Completed = 4,
    Cancelled = 5,
    NoShow = 6,
    AwaitingAuthorisation = 7
}

/// <summary>Tooth-chart entry status (existing / planned / completed).</summary>
public enum ToothStatus
{
    Existing = 0,
    Planned = 1,
    Completed = 2
}

/// <summary>Treatment plan lifecycle.</summary>
public enum TreatmentPlanStatus
{
    Draft = 0,
    Proposed = 1,
    Accepted = 2,
    InProgress = 3,
    Completed = 4,
    Cancelled = 5
}

/// <summary>Claim lifecycle through the switching house.</summary>
public enum ClaimStatus
{
    Draft = 0,
    Queued = 1,
    Submitted = 2,
    Accepted = 3,
    PartiallyPaid = 4,
    Rejected = 5,
    ShortPaid = 6,
    Cancelled = 7
}

/// <summary>Invoice lifecycle.</summary>
public enum InvoiceStatus
{
    Draft = 0,
    Issued = 1,
    PartiallyPaid = 2,
    Paid = 3,
    Overdue = 4,
    WrittenOff = 5,
    Cancelled = 6
}

/// <summary>SA payment rails.</summary>
public enum PaymentMethod
{
    Yoco = 0,
    SnapScan = 1,
    Speedpoint = 2,
    PayShap = 3,
    EFT = 4,
    Cash = 5
}

/// <summary>Idempotent payment state machine (Initiated -> Pending -> Confirmed | Failed | Uncertain).</summary>
public enum PaymentState
{
    Initiated = 0,
    Pending = 1,
    Confirmed = 2,
    Failed = 3,
    Uncertain = 4
}

/// <summary>Consent type (POPIA / Clinical / Marketing WhatsApp).</summary>
public enum ConsentType
{
    POPIA = 0,
    Clinical = 1,
    MarketingWhatsApp = 2
}

/// <summary>RBAC role enforced at the API boundary.</summary>
public enum UserRole
{
    Owner = 0,
    Associate = 1,
    Hygienist = 2,
    Assistant = 3,
    Reception = 4,
    Billing = 5,
    Manager = 6,
    InformationOfficer = 7
}
