namespace API.Infrastructure;

public class OptionalCookieCleanupMiddleware
{
    private readonly RequestDelegate _next;

    public OptionalCookieCleanupMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task InvokeAsync(HttpContext context, ICookieConsentService cookieConsentService)
    {
        if (!cookieConsentService.HasConsent())
        {
            cookieConsentService.RemoveAllOptionalCookies();
        }

        await _next(context);
    }
}
