using Corporate.Content;
using Microsoft.AspNetCore.Mvc;

namespace CorporateFixture.Controllers;

public sealed class ContentController(ContentFeatures features) : Controller
{
    [HttpGet("/")]
    public IActionResult Root() => RedirectToAction(nameof(Home), new { culture = "vi-VN" });

    [HttpGet("/{culture}")]
    public async Task<IActionResult> Home([FromRoute] string culture, CancellationToken token)
    {
        if (PublicScope(culture) is not { } scope) return NotFound();
        return View(new StaticPage(culture, culture == "vi-VN" ? "Trang chủ" : "Home",
            await features.MenuAsync(scope, 10, token)));
    }

    [HttpGet("/{culture}/about")]
    public IActionResult About([FromRoute] string culture) =>
        PublicScope(culture) is null ? NotFound() : View(model: culture);

    [HttpGet("/{culture}/articles")]
    public async Task<IActionResult> Index([FromRoute] string culture, string? q, string? category,
        int page = 1, CancellationToken token = default)
    {
        if (PublicScope(culture) is not { } scope) return NotFound();
        if (!ModelState.IsValid || page < 1 || q?.Length > 120 || category?.Length > 40) return BadRequest();
        var rows = await features.ListAsync(scope, q, category, page, 2, token);
        return View(new DisplayListing(rows, q, category, culture));
    }

    #region fixture-detail-route
    [HttpGet("/{culture}/articles/{slug}")]
    public async Task<IActionResult> Detail([FromRoute] string culture, [FromRoute] string slug, CancellationToken token)
    {
        if (PublicScope(culture) is not { } scope) return NotFound();
        string path = $"/{culture}/articles/{slug}";
        var detail = await features.DetailAsync(scope, path, token);
        if (detail is null)
        {
            var page = await features.PageAsync(scope, path, token);
            return page is null ? NotFound() : View("Info", page);
        }

        var breadcrumbs = await features.BreadcrumbAsync(scope, detail.Id, token);
        var related = await features.RelatedAsync(scope, detail.Id, detail.Category, token);
        return View(new DetailPage(detail, breadcrumbs, related));
    }
    #endregion

    private static ContentScope? PublicScope(string culture) => culture is "vi-VN" or "en-US"
        ? new ContentScope("corporate", culture, Visibility.Published)
        : null;
}
