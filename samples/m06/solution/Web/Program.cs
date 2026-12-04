using Corporate.Content;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<IContentSource, FixtureSource>();
builder.Services.AddSingleton<PublicationCache>();
builder.Services.AddSingleton<ContentFeatures>();
builder.Services.AddControllersWithViews();
var app = builder.Build();
app.MapControllers();
app.Run();
