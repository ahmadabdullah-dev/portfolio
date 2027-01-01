namespace API.Services.Interfaces;

public interface ICookieConsentService
{
    bool HasConsent();
    void SetOptionalCookie(string name, string value, CookieOptions? options = null);
    void RemoveOptionalCookie(string name, CookieOptions? options = null);
    void RemoveAllOptionalCookies();
}
