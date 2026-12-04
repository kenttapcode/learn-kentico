using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
// inject
public sealed class ArticleService(IRepo repo) { public int Count() => -1; }
// end inject

// scopes
public static class Wiring { public static void Add(IServiceCollection services) { } }
// end scopes
