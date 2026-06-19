namespace PraxisDental.Data.Entities;

/// <summary>SADA procedure code (e.g. 8101 oral examination); lab codes (+L / SADTC) flagged.</summary>
public class ProcedureCode : BaseEntity
{
    /// <summary>SADA / SADTC code.</summary>
    public string Code { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    /// <summary>True for laboratory (+L / SADTC) codes for technician work.</summary>
    public bool IsLabCode { get; set; }
}
