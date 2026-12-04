using Corporate.Builder;
using Corporate.Content;

namespace Corporate.Release;

public sealed class CategoryArticles(ContentFeatures content) : ILandingArticles
{
    #region category-filter
    public async Task<IReadOnlyList<ListingItem>> LoadAsync(string culture, Articles settings, CancellationToken token)
    {
        var scope = new ContentScope("corporate", culture, Visibility.Published);
        var listing = await content.ListAsync(scope, term: null, category: settings.Category,
            page: 1, size: WidgetRules.TakeLimit(settings.Limit), token);
        return listing.Items;
    }
    #endregion
}
