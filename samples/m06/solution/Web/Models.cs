using Corporate.Content;

namespace CorporateFixture;

public sealed record DetailPage(ArticleDetail Article, IReadOnlyList<PageNode> Breadcrumbs,
    IReadOnlyList<ListingItem> Related);
public sealed record DisplayListing(ListingPage Data, string? Query, string? Category, string Culture);
public sealed record StaticPage(string Culture, string Title, IReadOnlyList<PageNode> Menu);
