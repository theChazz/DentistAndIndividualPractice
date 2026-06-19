using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace PraxisDental.Api.Services;

/// <summary>
/// Converts any unhandled exception into an RFC7807 <see cref="ProblemDetails"/> response carrying a
/// generic message and a correlation id only. It never leaks a stack trace, file path or the caller's
/// Authorization header — in any environment. The full detail is logged server-side against the same id.
/// </summary>
public sealed class GlobalExceptionHandler : IExceptionHandler
{
    private readonly ILogger<GlobalExceptionHandler> _logger;

    public GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger) => _logger = logger;

    public async ValueTask<bool> TryHandleAsync(
        HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
    {
        var correlationId = httpContext.TraceIdentifier;

        // Log the real error server-side (never to the client).
        _logger.LogError(exception, "Unhandled exception. CorrelationId={CorrelationId}", correlationId);

        var problem = new ProblemDetails
        {
            Status = StatusCodes.Status500InternalServerError,
            Title = "An unexpected error occurred.",
            Detail = "The request could not be completed. Quote the correlation id when contacting support.",
            Type = "https://httpstatuses.com/500"
        };
        problem.Extensions["correlationId"] = correlationId;

        httpContext.Response.StatusCode = StatusCodes.Status500InternalServerError;
        httpContext.Response.ContentType = "application/problem+json";
        await httpContext.Response.WriteAsJsonAsync(problem, cancellationToken);
        return true;
    }
}
