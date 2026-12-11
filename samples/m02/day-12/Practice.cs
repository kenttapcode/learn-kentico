using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

public sealed class ArticleService
{
    private readonly IRepo repository;

    public ArticleService(IRepo repository)
    {
        this.repository = repository;
    }

    public int Count()
    {
        // inject
        return -1;
        // end inject
    }
}

public static class Wiring
{
    public static void Add(IServiceCollection services)
    {
        // scopes
        // Đăng ký hai service tại đây.
        // end scopes
    }
}
