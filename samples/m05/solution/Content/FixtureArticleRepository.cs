using Corporate;

namespace Corporate.Content;

public sealed class FixtureArticleRepository(IContentSource source, ContentScope scope) : IArticleRepository
{
    #region fixture-adapter
    public async Task<IReadOnlyList<Article>> ReadAsync(CancellationToken token)
    {
        var data = await source.ReadAsync(scope with { Mode = Visibility.Published }, token);
        return data.Articles.Select(row => new Article(row.Id, row.Title, published: true, rank: row.Rank)).ToArray();
    }
    #endregion
}
