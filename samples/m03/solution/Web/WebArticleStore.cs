using Corporate;

namespace CorporateMvc;

public sealed class WebArticleStore : IArticleRepository
{
    private readonly ArticleStore store = ArticleStore.Seed();
    private readonly object gate = new();

    public Task<IReadOnlyList<Article>> ReadAsync(CancellationToken token)
    {
        token.ThrowIfCancellationRequested();
        lock (gate)
        {
            return Task.FromResult<IReadOnlyList<Article>>(store.All
                .Select(a => new Article(a.Id, a.Title, a.Published, a.Rank)).ToArray());
        }
    }

    public bool Rename(int id, string title)
    {
        lock (gate)
        {
            var article = store.Find(id);
            if (article is null || !article.Published) return false;
            article.Rename(title);
            return true;
        }
    }
}
