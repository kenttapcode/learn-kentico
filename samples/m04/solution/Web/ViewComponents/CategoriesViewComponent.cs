using CorporateMvc.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CorporateMvc;

public sealed record CategoryCount(string Name, int PublicCount);

public sealed class CategoriesViewComponent(CorporateContext db) : ViewComponent
{
    #region category-component
    public async Task<IViewComponentResult> InvokeAsync()
    {
        var options = await db.Categories.AsNoTracking().OrderBy(c => c.Id)
            .Select(c => new CategoryCount(c.Name, db.Articles.Count(a => a.CategoryId == c.Id && a.Published)))
            .ToArrayAsync(HttpContext.RequestAborted);
        return View(options);
    }
    #endregion
}
