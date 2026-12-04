using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
if (args.Length == 0)
{
    #region demo-d12
    var builder = Host.CreateApplicationBuilder();
    builder.Services.AddScoped<IRepo, SeedRepo>();
    using var host = builder.Build();
    using var scope = host.Services.CreateScope();
    var first = scope.ServiceProvider.GetRequiredService<IRepo>();
    var second = scope.ServiceProvider.GetRequiredService<IRepo>();
    Console.WriteLine(ReferenceEquals(first, second));
    #endregion
    return 0;
}

switch (args[0])
{
    case "inject":
    {
        Check(new ArticleService(new SeedRepo()).Count()==3 && new ArticleService(new EmptyRepo()).Count()==0,"Fake repository");
        break;
    }
    case "scopes":
    {
        var services=new ServiceCollection();
        Wiring.Add(services);
        using var root=services.BuildServiceProvider(new ServiceProviderOptions { ValidateScopes=true });
        using var a=root.CreateScope(); using var b=root.CreateScope();
        var first=a.ServiceProvider.GetRequiredService<IRepo>();
        Check(ReferenceEquals(first,a.ServiceProvider.GetRequiredService<IRepo>()) && !ReferenceEquals(first,b.ServiceProvider.GetRequiredService<IRepo>()),"Scope");
        Check(a.ServiceProvider.GetRequiredService<ArticleService>().Count()==3,"Service");
        break;
    }
    default:
        Console.Error.WriteLine("Lệnh kiểm không hợp lệ.");
        return 2;
}
Console.WriteLine("PASS");
return 0;

static void Check(bool condition, string message)
{
    if (!condition) throw new InvalidOperationException(message);
}
