using Microsoft.AspNetCore.Mvc.Filters;

namespace CorporateMvc;

public sealed class ActionTraceFilter(ILogger<ActionTraceFilter> logger) : IAsyncActionFilter
{
    public async Task OnActionExecutionAsync(ActionExecutingContext context, ActionExecutionDelegate next)
    {
        var id = context.HttpContext.TraceIdentifier;
        logger.LogInformation("Action {Trace} before", id);
        var result = await next();
        logger.LogInformation("Action {Trace} after {Result}", id, result.Result?.GetType().Name);
    }
}
