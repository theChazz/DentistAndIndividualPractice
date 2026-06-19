namespace PraxisDental.Api.Services;

/// <summary>Hashes and verifies staff passwords.</summary>
public interface IPasswordHasher
{
    string Hash(string password);
    bool Verify(string password, string hash);
}
