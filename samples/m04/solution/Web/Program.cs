using Corporate;
using CorporateMvc;
using CorporateMvc.Data;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
var connection = builder.Configuration.GetConnectionString("Corporate")
    ?? throw new InvalidOperationException("Set ConnectionStrings__Corporate for the local lab.");

if (!string.Equals(new Microsoft.Data.SqlClient.SqlConnectionStringBuilder(connection).InitialCatalog,
    "CorporateMvcLab", StringComparison.OrdinalIgnoreCase))
{
    throw new InvalidOperationException("Use the dedicated CorporateMvcLab database.");
}
builder.Services.AddDbContext<CorporateContext>(options => options.UseSqlServer(connection));
builder.Services.AddScoped<SqlArticleRepository>();
builder.Services.AddScoped<IArticleRepository>(services => services.GetRequiredService<SqlArticleRepository>());
builder.Services.AddScoped<ArticleService>();
builder.Services.AddScoped<EditorStore>();
builder.Services.AddDistributedMemoryCache();
builder.Services.AddSession(options => options.Cookie.HttpOnly = true);
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.LoginPath = "/account/login";
        options.AccessDeniedPath = "/account/denied";
        options.Cookie.HttpOnly = true;
        options.Cookie.SameSite = SameSiteMode.Lax;
    });
builder.Services.AddAuthorization();
builder.Services.AddScoped<ActionTraceFilter>();
builder.Services.AddControllersWithViews(options =>
{
    options.Filters.Add(new AutoValidateAntiforgeryTokenAttribute());
    if (builder.Environment.IsDevelopment()) options.Filters.AddService<ActionTraceFilter>();
});

var app = builder.Build();
if (args.Contains("--migrate"))
{
    using var scope = app.Services.CreateScope();
    await scope.ServiceProvider.GetRequiredService<CorporateContext>().Database.MigrateAsync();
    return;
}

#region mvc-pipeline
if (!app.Environment.IsDevelopment()) app.UseExceptionHandler("/error");
if (app.Environment.IsDevelopment())
{
    app.Use(async (context, next) =>
    {
        app.Logger.LogInformation("Request {Trace} start", context.TraceIdentifier);
        await next(context);
        app.Logger.LogInformation("Request {Trace} end {Status}", context.TraceIdentifier, context.Response.StatusCode);
    });
}
app.UseRouting();
app.UseSession();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
#endregion
if (args.Contains("--show-query"))
{
    using var scope = app.Services.CreateScope();
    var db = scope.ServiceProvider.GetRequiredService<CorporateContext>();
    Console.WriteLine(db.Articles.AsNoTracking().Where(row => row.Published)
        .OrderByDescending(row => row.Rank).ThenBy(row => row.Id).ToQueryString());
    return;
}
app.Run();
