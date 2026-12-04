using Corporate;
using Corporate.Content;

namespace Corporate.Builder;

public interface ILandingArticles
{
    Task<IReadOnlyList<ListingItem>> LoadAsync(string culture, Articles settings, CancellationToken token);
}

public sealed class RecentArticles(IContentSource source, PublicationCache cache) : ILandingArticles
{
    #region listing-widget
    public async Task<IReadOnlyList<ListingItem>> LoadAsync(string culture, Articles settings, CancellationToken token)
    {
        var scope = new ContentScope("corporate", culture, Visibility.Published);
        var service = new ArticleService(new FixtureArticleRepository(source, scope));
        var cards = await service.PageAsync("", 1, WidgetRules.TakeLimit(settings.Limit), token);
        var data = await cache.ReadAsync(scope, token);
        var paths = data.Nodes.Where(node => node.Type == "Article").ToDictionary(node => node.Id, node => node.Path);
        return cards.Where(card => paths.ContainsKey(card.Id))
            .Select(card => new ListingItem(card.Id, card.Title, paths[card.Id])).ToArray();
    }
    #endregion
}
