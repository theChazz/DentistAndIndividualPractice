namespace PraxisDental.Api.Services;

/// <summary>
/// Validates a South African 13-digit ID number: 13 digits, a valid YYMMDD date prefix and the
/// Luhn check digit. Used so junk IDs like <c>0000000000000</c> are rejected at the API boundary.
/// </summary>
public static class SaIdValidator
{
    public static bool IsValid(string? id)
    {
        if (string.IsNullOrWhiteSpace(id)) return false;
        id = id.Trim();
        if (id.Length != 13) return false;
        foreach (var ch in id)
            if (ch < '0' || ch > '9') return false;

        if (!HasValidDatePrefix(id)) return false;
        return PassesLuhn(id);
    }

    private static bool HasValidDatePrefix(string id)
    {
        var yy = int.Parse(id.Substring(0, 2));
        var mm = int.Parse(id.Substring(2, 2));
        var dd = int.Parse(id.Substring(4, 2));
        if (mm < 1 || mm > 12) return false;
        if (dd < 1 || dd > 31) return false;

        // The century is ambiguous in an SA ID; accept the day if it is valid in either the 1900s
        // or 2000s interpretation of the two-digit year.
        return IsRealDate(1900 + yy, mm, dd) || IsRealDate(2000 + yy, mm, dd);
    }

    private static bool IsRealDate(int year, int month, int day)
    {
        if (day < 1) return false;
        return day <= DateTime.DaysInMonth(year, month);
    }

    /// <summary>Standard Luhn check across all 13 digits (last digit is the check digit).</summary>
    private static bool PassesLuhn(string id)
    {
        var sum = 0;
        var alternate = false;
        for (var i = id.Length - 1; i >= 0; i--)
        {
            var n = id[i] - '0';
            if (alternate)
            {
                n *= 2;
                if (n > 9) n -= 9;
            }
            sum += n;
            alternate = !alternate;
        }
        return sum % 10 == 0;
    }
}
