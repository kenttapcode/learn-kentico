using Corporate;

var builder = WebApplication.CreateBuilder(args);
#region mvc-host
builder.Services.AddControllersWithViews();
builder.Services.AddSingleton(ArticleStore.Seed());
builder.Services.AddScoped<IArticleRepository, MemoryRepository>();
builder.Services.AddScoped<ArticleService>();
var app = builder.Build();
#endregion

if (app.Environment.IsDevelopment())
{
    app.Use(async (context, next) =>
    {
        app.Logger.LogInformation("MVC {TraceId} 1 request", context.TraceIdentifier);
        await next(context);
        app.Logger.LogInformation("MVC {TraceId} 4 response {Status}", context.TraceIdentifier, context.Response.StatusCode);
    });
}

app.MapControllers();
app.Run();
