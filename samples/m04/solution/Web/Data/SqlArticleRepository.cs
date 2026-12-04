using Corporate;
using Microsoft.EntityFrameworkCore;

namespace CorporateMvc.Data;

public sealed class SqlArticleRepository(CorporateContext db) : IArticleRepository
{
    #region ef-adapter
    public async Task<IReadOnlyList<Article>> ReadAsync(CancellationToken token)
    {
        return await db.Articles.AsNoTracking()
            .Select(row => new Article(row.Id, row.Title, row.Published, row.Rank))
            .ToArrayAsync(token);
    }
    #endregion

    public Task<StoredArticle?> FindPublicAsync(int id, CancellationToken token) =>
        db.Articles.AsNoTracking().SingleOrDefaultAsync(row => row.Id == id && row.Published, token);
}
