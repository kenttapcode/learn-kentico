using Corporate;
using CorporateMvc;

var builder = WebApplication.CreateBuilder(args);
#region mvc-host
builder.Services.AddControllersWithViews(options => options.Filters.Add(new Microsoft.AspNetCore.Mvc.AutoValidateAntiforgeryTokenAttribute()));
builder.Services.AddSingleton<WebArticleStore>();
builder.Services.AddScoped<IArticleRepository>(services => services.GetRequiredService<WebArticleStore>());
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

if (!app.Environment.IsDevelopment()) app.UseExceptionHandler("/error");
app.MapControllers();
app.Run();
