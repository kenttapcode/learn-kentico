using Corporate;
using Microsoft.AspNetCore.Mvc;

namespace CorporateMvc.Controllers;

[Route("articles")]
public sealed class ArticlesController(ArticleService articles, WebArticleStore store) : Controller
{
    #region listing-binding
    [HttpGet("")]
    public async Task<IActionResult> Index([FromQuery] ListingInput input, CancellationToken token)
    {
        if (!ModelState.IsValid) return BadRequest("Bộ lọc không hợp lệ.");
        string query = input.Q?.Trim() ?? "";
        var cards = await articles.PageAsync(query, input.Page, 2, token);
        return View(new ListingViewModel(query, input.Page, cards));
    }
    #endregion

    #region article-detail
    [HttpGet("{id:int:min(1)}", Name = "article-detail")]
    public async Task<IActionResult> Detail([FromRoute] int id, CancellationToken token)
    {
        var article = await FindAsync(id, token);
        return article is null ? NotFound() : View(new ArticleViewModel(article.Id, article.Title));
    }
    #endregion

    [HttpGet("{id:int:min(1)}/edit", Name = "article-edit")]
    public async Task<IActionResult> Edit([FromRoute] int id, CancellationToken token)
    {
        var article = await FindAsync(id, token);
        return article is null ? NotFound() : View(new EditTitle { Title = article.Title });
    }

    #region edit-title
    [HttpPost("{id:int:min(1)}/edit")]
    public async Task<IActionResult> Edit([FromRoute] int id, EditTitle input, CancellationToken token)
    {
        if (await FindAsync(id, token) is null) return NotFound();
        if (!ModelState.IsValid) return View(input);
        if (!store.Rename(id, input.Title!)) return NotFound();
        return RedirectToRoute("article-detail", new { id });
    }
    #endregion

    private async Task<Article?> FindAsync(int id, CancellationToken token)
    {
        var rows = await store.ReadAsync(token);
        return rows.FirstOrDefault(a => a.Id == id && a.Published);
    }
}
