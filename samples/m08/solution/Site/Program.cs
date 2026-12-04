using Corporate.Builder;
using Corporate.BuilderWeb;
using Corporate.Release;

var builder = WebApplication.CreateBuilder(args);
builder.WebHost.UseStaticWebAssets();
builder.Services.AddBuilderFixture().AddControllersWithViews()
    .AddApplicationPart(typeof(CorporateFixture.Controllers.ContentController).Assembly);
builder.Services.AddScoped<ILandingArticles, CategoryArticles>();
builder.Services.AddSingleton(new BuilderOptions(CategoryFilter: true));

var app = builder.Build();
app.UseStaticFiles();
app.MapControllers();
app.Run();
