using Corporate;
using Microsoft.Extensions.DependencyInjection;

Console.InputEncoding = System.Text.Encoding.UTF8;
Console.OutputEncoding = System.Text.Encoding.UTF8;
var store = ArticleStore.Seed();
var services = new ServiceCollection();
services.AddSingleton(store);
services.AddScoped<IArticleRepository, MemoryRepository>();
services.AddScoped<ArticleService>();
using var provider = services.BuildServiceProvider(new ServiceProviderOptions { ValidateScopes = true });
Console.WriteLine("Article Manager");
string? line;
while ((line = Console.ReadLine()) is not null && !line.Trim().Equals("quit", StringComparison.OrdinalIgnoreCase))
{
    string[] parts = line.Trim().Split(' ', 4, StringSplitOptions.RemoveEmptyEntries);
    if (parts.Length == 0 || parts[0] is not ("page" or "cancel"))
    {
        Console.WriteLine(EditorCommands.Execute(store, line));
        continue;
    }
    if (parts.Length < 3 || !int.TryParse(parts[1], out int page) || page < 1 ||
        !int.TryParse(parts[2], out int size) || size < 1 || (long)(page - 1) * size > int.MaxValue)
    {
        Console.WriteLine("PAGE");
        continue;
    }
    using var scope = provider.CreateScope();
    using var source = new CancellationTokenSource();
    ConsoleCancelEventHandler onCancel = (_, e) => { e.Cancel = true; source.Cancel(); };
    Console.CancelKeyPress += onCancel;
    try
    {
        var query = scope.ServiceProvider.GetRequiredService<ArticleService>();
        var pending = query.PageAsync(parts.Length == 4 ? parts[3] : "", page, size, source.Token);
        if (parts[0] == "cancel") source.Cancel();
        var cards = await pending;
        Console.WriteLine(cards.Length == 0 ? "EMPTY" : string.Join(Environment.NewLine, cards.Select(a => $"{a.Id} | {a.Title}")));
    }
    catch (OperationCanceledException) when (source.IsCancellationRequested)
    {
        Console.WriteLine("CANCELED");
    }
    finally
    {
        Console.CancelKeyPress -= onCancel;
    }
}
