using Corporate.BuilderWeb;

var builder = WebApplication.CreateBuilder(args);
builder.WebHost.UseStaticWebAssets();
builder.Services.AddBuilderFixture().AddControllersWithViews()
    .AddApplicationPart(typeof(CorporateFixture.Controllers.ContentController).Assembly);
var app = builder.Build();
app.UseStaticFiles();
app.MapControllers();
app.Run();
