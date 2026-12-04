using Corporate.Builder;
using Corporate.Content;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.DependencyInjection;

namespace Corporate.BuilderWeb;

public static class BuilderRegistration
{
    public static IServiceCollection AddBuilderFixture(this IServiceCollection services)
    {
        services.AddSingleton<IContentSource, FixtureSource>();
        services.AddSingleton<PublicationCache>();
        services.AddSingleton<ContentFeatures>();
        services.AddScoped<ILandingArticles, RecentArticles>();
        services.AddSingleton<FixtureInbox>();
        services.AddSingleton(new BuilderOptions());
        services.AddControllersWithViews(options => options.Filters.Add(new AutoValidateAntiforgeryTokenAttribute()))
            .AddApplicationPart(typeof(LandingController).Assembly);
        return services;
    }
}
