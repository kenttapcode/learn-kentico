using Corporate;
using Corporate.Content;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Corporate.Content.Tests;

[TestClass]
public sealed class ContentTests
{
    private static readonly ContentScope Vietnamese = new("corporate", "vi-VN", Visibility.Published);
    private static readonly ContentScope English = Vietnamese with { Culture = "en-US" };
    private readonly FixtureSource source = new();

    [TestMethod]
    public async Task AdapterPreservesM02ContractAndPublicOrder()
    {
        var repo = new FixtureArticleRepository(source, Vietnamese);
        var service = new ArticleService(repo);
        var result = await service.PageAsync("", 1, 2, default);
        CollectionAssert.AreEqual(new[] { 7, 1 }, result.Select(card => card.Id).ToArray());
        Assert.IsFalse((await repo.ReadAsync(default)).Any(row => row.Id == 2));
        using var cancel = new CancellationTokenSource();
        cancel.Cancel();
        await Assert.ThrowsExactlyAsync<OperationCanceledException>(() => repo.ReadAsync(cancel.Token));
    }

    [TestMethod]
    public async Task ScopeAndNavigationKeepTreeAndCulture()
    {
        var features = new ContentFeatures(new PublicationCache(source));
        var root = await features.MenuAsync(Vietnamese, 10, default);
        CollectionAssert.AreEqual(new[] { 12, 11 }, root.Select(node => node.Id).ToArray());
        Assert.AreEqual(0, (await features.MenuAsync(Vietnamese, 11, default)).Count);
        CollectionAssert.AreEqual(new[] { 10, 11, 1 }, (await features.BreadcrumbAsync(Vietnamese, 1, default))
            .Select(node => node.Id).ToArray());
        Assert.IsNull(await features.DetailAsync(English, "/vi-VN/articles/razor", default));
        Assert.IsNull(await features.DetailAsync(Vietnamese with { Site = "partner" }, "/vi-VN/articles/razor", default));
    }

    [TestMethod]
    public async Task ListingHasStablePagesRelatedAndEmptyResults()
    {
        var features = new ContentFeatures(new PublicationCache(source));
        var first = await features.ListAsync(Vietnamese, "", " WEB ", 1, 2, default);
        var second = await features.ListAsync(Vietnamese, null, "web", 2, 2, default);
        CollectionAssert.AreEqual(new[] { 7, 1 }, first.Items.Select(item => item.Id).ToArray());
        CollectionAssert.AreEqual(new[] { 3 }, second.Items.Select(item => item.Id).ToArray());
        Assert.AreEqual(3, first.Total);
        Assert.AreEqual(2, (await features.ListAsync(Vietnamese, "RAZOR", "web", 1, 5, default)).Total);
        Assert.AreEqual(0, (await features.ListAsync(Vietnamese, "not-present", "web", 1, 2, default)).Items.Count);
        Assert.AreEqual(0, (await features.ListAsync(Vietnamese, null, null, int.MaxValue, 2, default)).Items.Count);
        CollectionAssert.AreEqual(new[] { 7, 3 }, (await features.RelatedAsync(Vietnamese, 1, "web", default))
            .Select(item => item.Id).ToArray());
    }

    [TestMethod]
    public async Task DetailFallsBackAfterTitleChanges()
    {
        var snapshot = await source.ReadAsync(Vietnamese, default);
        var row = snapshot.Articles.Single(article => article.Id == 1);
        var detail = ArticleMapper.ToDetail(row with { Title = "Tên mới", SeoTitle = " ", SeoDescription = "", MediaUrl = "" }, "/vi-VN/articles/razor");
        Assert.AreEqual("Tên mới", detail.SeoTitle);
        Assert.AreEqual(row.Summary, detail.SeoDescription);
        Assert.IsNull(detail.MediaUrl);
    }

    #region cache-test
    [TestMethod]
    public async Task PreviewBypassesCacheAndPublishInvalidatesOnlyOneCulture()
    {
        var cache = new PublicationCache(source);
        var features = new ContentFeatures(cache);
        async Task<ArticleDetail?> Razor(ContentScope scope) =>
            await features.DetailAsync(scope, "/" + scope.Culture + "/articles/razor", default);

        var before = await Razor(Vietnamese);
        var other = await cache.ReadAsync(English, default);
        Assert.AreEqual("Razor", before?.Title);
        Assert.AreEqual("Razor · bản nháp", (await Razor(Vietnamese with { Mode = Visibility.Preview }))?.Title);
        Assert.IsNull(await features.DetailAsync(Vietnamese, "/vi-VN/articles/preview", default));
        Assert.IsNotNull(await features.DetailAsync(Vietnamese with { Mode = Visibility.Preview }, "/vi-VN/articles/preview", default));
        Assert.AreEqual("Razor", (await Razor(Vietnamese))?.Title);

        var row = (await source.ReadAsync(Vietnamese, default)).Articles.Single(item => item.Id == 1);
        source.SimulatePublish(Vietnamese, row with { Title = "Razor đã phát hành" });
        Assert.AreEqual("Razor", (await Razor(Vietnamese))?.Title);
        cache.Invalidate(Vietnamese.Site, Vietnamese.Culture);
        Assert.AreEqual("Razor đã phát hành", (await Razor(Vietnamese))?.Title);
        Assert.AreSame(other, await cache.ReadAsync(English, default));
        Assert.AreEqual("Razor guide", (await Razor(English))?.Title);
    }
    #endregion
}
