using Corporate;
using Microsoft.AspNetCore.Mvc;

namespace CorporateMvc.Controllers;

public sealed class HomeController(ArticleService articles, ILogger<HomeController> logger) : Controller
{
    #region home-request
    [HttpGet("/")]
    public async Task<IActionResult> Index(CancellationToken token)
    {
        logger.LogInformation("MVC {TraceId} 2 HomeController.Index", HttpContext.TraceIdentifier);
        var cards = await articles.PageAsync("", 1, 2, token);
        return View(cards);
    }
    #endregion

    [HttpGet("/about")]
    public IActionResult About() => View();

    [Route("/error")]
    [IgnoreAntiforgeryToken]
    public IActionResult Error() { Response.StatusCode = 500; return View(); }
}
