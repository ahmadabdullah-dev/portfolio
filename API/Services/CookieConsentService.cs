namespace API.Services;

public class CookieConsentService : ICookieConsentService
{
    public const string ConsentCookieName = "cookie_consent";
    public const string AcceptedValue = "accepted";

    public static readonly string[] OptionalCookieNames = Array.Empty<string>();

    private readonly IHttpContextAccessor _httpContextAccessor;

    public CookieConsentService(IHttpContextAccessor httpContextAccessor)
    {
        _httpContextAccessor = httpContextAccessor;
    }

    public bool HasConsent()
    {
        var context = _httpContextAccessor.HttpContext;
        if (context is null) return false;

        return context.Request.Cookies.TryGetValue(ConsentCookieName, out var value)
               && string.Equals(value, AcceptedValue, StringComparison.Ordinal);
    }

    public void SetOptionalCookie(string name, string value, CookieOptions? options = null)
    {
        var context = _httpContextAccessor.HttpContext;
        if (context is null) return;

        var cookieOptions = options ?? CreateDefaultCookieOptions(context);

        if (HasConsent())
        {
            context.Response.Cookies.Append(name, value, cookieOptions);
        }
        else
        {
            context.Response.Cookies.Delete(name, cookieOptions);
        }
    }

    public void RemoveOptionalCookie(string name, CookieOptions? options = null)
    {
        var context = _httpContextAccessor.HttpContext;
        if (context is null) return;

        context.Response.Cookies.Delete(name, options ?? CreateDefaultCookieOptions(context));
    }

    public void RemoveAllOptionalCookies()
    {
        var context = _httpContextAccessor.HttpContext;
        if (context is null || OptionalCookieNames.Length == 0) return;

        var deleteOptions = CreateDefaultCookieOptions(context);
        foreach (var cookieName in OptionalCookieNames)
        {
            if (context.Request.Cookies.ContainsKey(cookieName))
            {
                context.Response.Cookies.Delete(cookieName, deleteOptions);
            }
        }
    }

    private static CookieOptions CreateDefaultCookieOptions(HttpContext context) => new()
    {
        Path = "/",
        SameSite = SameSiteMode.Lax,
        Secure = context.Request.IsHttps
    };
}
