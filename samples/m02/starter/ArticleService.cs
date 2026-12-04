namespace Corporate;

public sealed record ArticleCard(int Id, string Title);

public sealed class ArticleService(IArticleRepository repository)
{
    public async Task<ArticleCard[]> PageAsync(string keyword, int page, int size, CancellationToken token)
    {
        ArgumentOutOfRangeException.ThrowIfLessThan(page, 1);
        ArgumentOutOfRangeException.ThrowIfLessThan(size, 1);
        var rows = await repository.ReadAsync(CancellationToken.None);
        token.ThrowIfCancellationRequested();
        return rows.Where(a => a.Published && a.Title.Contains(keyword, StringComparison.OrdinalIgnoreCase))
            .OrderByDescending(a => a.Rank)
            .Skip(checked((page - 1) * size))
            .Take(size)
            .Select(a => new ArticleCard(a.Id, a.Title))
            .ToArray();
    }
}
