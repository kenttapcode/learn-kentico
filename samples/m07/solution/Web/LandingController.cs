using Corporate.Builder;
using Corporate.Content;
using Microsoft.AspNetCore.Mvc;

namespace Corporate.BuilderWeb;

public sealed record BuilderOptions(bool CategoryFilter = false);
public sealed record LandingView(LandingPlan Plan, IReadOnlyDictionary<string, IReadOnlyList<ListingItem>> Listings,
    ContactInput Contact, bool CategoryFilter, string? SelectedCategory);

public sealed class LandingController(ILandingArticles articles, FixtureInbox inbox, BuilderOptions options) : Controller
{
    [HttpGet("/{culture:regex(^(vi-VN|en-US)$)}/{template:regex(^(landing|content)$)}", Name = "fixture-landing")]
    public async Task<IActionResult> Index([FromRoute] string culture, [FromRoute] string template,
        [FromQuery] bool alternate, [FromQuery] string? category, CancellationToken token)
    {
        if (!ModelState.IsValid || category?.Length > 40) return BadRequest();
        return View(await Read(culture, template, alternate, category, new ContactInput(), token));
    }

    #region fixture-form
    [HttpPost("/{culture:regex(^(vi-VN|en-US)$)}/{template:regex(^(landing|content)$)}/contact")]
    public async Task<IActionResult> Contact([FromRoute] string culture, [FromRoute] string template,
        [Bind(Prefix = "Contact")] ContactInput input, CancellationToken token)
    {
        if (!string.IsNullOrWhiteSpace(input.Topic) && !ContactTopics.Options.Contains(input.Topic))
            ModelState.AddModelError("Contact.Topic", "Chọn chủ đề trong danh sách.");
        if (!ModelState.IsValid) return View("Index", await Read(culture, template, false, null, input, token));

        int receipt = inbox.Add(input);
        return RedirectToRoute("fixture-receipt", new { culture, template, receipt });
    }
    #endregion

    [HttpGet("/{culture:regex(^(vi-VN|en-US)$)}/{template:regex(^(landing|content)$)}/receipt/{receipt:int:min(1)}",
        Name = "fixture-receipt")]
    public IActionResult Receipt([FromRoute] int receipt) =>
        receipt <= inbox.Count ? View(receipt) : NotFound();

    private async Task<LandingView> Read(string culture, string template, bool alternate, string? category,
        ContactInput input, CancellationToken token)
    {
        var plan = LandingPlans.Create(template.ToLowerInvariant(),
            culture.Equals("vi-VN", StringComparison.OrdinalIgnoreCase) ? "vi-VN" : "en-US", alternate);
        var listings = new Dictionary<string, IReadOnlyList<ListingItem>>();
        foreach (var config in plan.Main.Sections.SelectMany(section => section.Zones)
            .SelectMany(zone => zone.Widgets).OfType<Articles>())
        {
            listings[config.InstanceId] = await articles.LoadAsync(culture, config with { Category = category }, token);
        }
        return new LandingView(plan, listings, input, options.CategoryFilter, category);
    }
}
