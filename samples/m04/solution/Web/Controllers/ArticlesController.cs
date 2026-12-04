using Corporate;
using CorporateMvc.Data;
using Microsoft.AspNetCore.Mvc;

namespace CorporateMvc.Controllers;

[Route("articles")]
public sealed class ArticlesController(ArticleService articles, SqlArticleRepository repository) : Controller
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
        var article = await repository.FindPublicAsync(id, token);
        return article is null ? NotFound() : View(new ArticleViewModel(article.Id, article.Title));
    }
    #endregion

}
