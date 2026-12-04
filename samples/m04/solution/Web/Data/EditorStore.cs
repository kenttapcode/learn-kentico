using Corporate;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;

namespace CorporateMvc.Data;

public sealed class EditorStore(CorporateContext db)
{
    public async Task<bool> CreateAsync(int id, string title, int categoryId, CancellationToken token)
    {
        if (!await db.Categories.AnyAsync(row => row.Id == categoryId, token)) return false;
        var article = new Article(id, title);
        db.Articles.Add(new StoredArticle { Id = id, Title = article.Title, CategoryId = categoryId });
        try
        {
            return await db.SaveChangesAsync(token) == 1;
        }
        catch (DbUpdateException error) when (error.InnerException is SqlException { Number: 2601 or 2627 })
        {
            return false;
        }
    }

    public Task<StoredArticle?> FindAsync(int id, CancellationToken token) =>
        db.Articles.AsNoTracking().SingleOrDefaultAsync(row => row.Id == id, token);

    public async Task<bool> RenameAsync(int id, string title, CancellationToken token)
    {
        var row = await db.Articles.SingleOrDefaultAsync(a => a.Id == id, token);
        if (row is null) return false;
        var article = new Article(row.Id, row.Title, row.Published, row.Rank);
        article.Rename(title);
        row.Title = article.Title;
        try
        {
            await db.SaveChangesAsync(token);
            return true;
        }
        catch (DbUpdateConcurrencyException)
        {
            return false;
        }
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken token) =>
        await db.Articles.Where(row => row.Id == id).ExecuteDeleteAsync(token) == 1;
}
