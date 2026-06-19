using PraxisDental.Api.Services;

namespace PraxisDental.Tests;

public class SaIdValidationTests
{
    [Theory]
    [InlineData("9001015800088")]   // valid, Luhn-checked
    [InlineData("8505125800086")]   // valid, Luhn-checked
    public void Accepts_ValidSaId(string id) => Assert.True(SaIdValidator.IsValid(id));

    [Theory]
    [InlineData("0000000000000")]   // all zeros: invalid date prefix (00 month/day)
    [InlineData("9001015800087")]   // wrong Luhn check digit
    [InlineData("90010158000")]     // too short
    [InlineData("90010158000877")]  // too long
    [InlineData("90010158000ab")]   // non-digit
    [InlineData("9013015800080")]   // month 13 invalid
    [InlineData("9002305800085")]   // 30 Feb invalid
    [InlineData("")]
    [InlineData(null)]
    public void Rejects_InvalidSaId(string? id) => Assert.False(SaIdValidator.IsValid(id));
}
