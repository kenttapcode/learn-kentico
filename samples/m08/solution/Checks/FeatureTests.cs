using System.ComponentModel.DataAnnotations;
using Corporate.Builder;
using Corporate.Content;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Corporate.Release.Tests;

[TestClass]
public sealed class FeatureTests
{
    #region category-test
    [TestMethod]
    public async Task CategoryChangesTheListAndEmptySelectionPreservesDefault()
    {
        var source = new FixtureSource();
        var cache = new PublicationCache(source);
        var before = new RecentArticles(source, cache);
        var after = new CategoryArticles(new ContentFeatures(cache));
        var config = new Articles("latest", 2);
        var original = await before.LoadAsync("vi-VN", config, default);
        var filtered = await after.LoadAsync("vi-VN", config with { Category = "cms" }, default);
        CollectionAssert.AreEqual(new[] { 8 }, Ids(filtered));
        CollectionAssert.AreEqual(Ids(original), Ids(await after.LoadAsync("vi-VN", config with { Category = "" }, default)));
        var english = await after.LoadAsync("en-US", config with { Category = "cms" }, default);
        Assert.AreEqual(0, english.Count);
    }
    #endregion

    [TestMethod]
    public void ShapeAndCtaAreDeterministic()
    {
        var standard = LandingPlans.Create("landing", "vi-VN", false);
        var alternate = LandingPlans.Create("landing", "vi-VN", true);
        var content = LandingPlans.Create("content", "vi-VN", false);
        Assert.AreEqual("corporate-main", standard.Main.Id);
        Assert.AreEqual("hero", standard.Main.Sections[0].Id);
        Assert.AreEqual("information", alternate.Main.Sections[0].Id);
        Assert.AreEqual("listing", content.Main.Sections.Single().Id);
        var heroes = standard.Main.Sections.SelectMany(section => section.Zones)
            .SelectMany(zone => zone.Widgets).OfType<Hero>().ToArray();
        Assert.AreEqual(2, heroes.Length);
        Assert.AreNotEqual(heroes[0].Title, heroes[1].Title);
        Assert.IsNull(heroes[0].Image);
        Assert.IsFalse(string.IsNullOrEmpty(heroes[1].Alt));
        Assert.IsNull(WidgetRules.LocalTarget(null));
        Assert.IsNull(WidgetRules.LocalTarget("//outside.invalid"));
        Assert.IsNull(WidgetRules.LocalTarget("/\\outside.invalid"));
        Assert.AreEqual("/vi-VN/landing#contact", WidgetRules.LocalTarget("/vi-VN/landing#contact"));
    }

    [TestMethod]
    public void OnlyValidSyntheticSubmissionIsStored()
    {
        var inbox = new FixtureInbox();
        var input = new ContactInput { Email = "learner@example.test", Topic = "Other", Message = "Nội dung giả" };
        Assert.ThrowsExactly<ValidationException>(() => inbox.Add(input));
        Assert.AreEqual(0, inbox.Count);
        input.Topic = "General";
        Assert.AreEqual(1, inbox.Add(input));
        Assert.AreEqual(1, inbox.Count);
    }

    private static int[] Ids(IReadOnlyList<ListingItem> items) => items.Select(row => row.Id).ToArray();
}
