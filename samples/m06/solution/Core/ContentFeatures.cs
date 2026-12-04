namespace Corporate.Content;

public sealed record ListingItem(int Id, string Title, string Path);
public sealed record ListingPage(IReadOnlyList<ListingItem> Items, int Total, int Page, int Size);

public sealed class ContentFeatures(PublicationCache cache)
{
    public async Task<PageNode?> PageAsync(ContentScope scope, string path, CancellationToken token)
    {
        var data = await cache.ReadAsync(scope, token);
        return data.Nodes.FirstOrDefault(node => node.Type == "Page" &&
            string.Equals(node.Path, path, StringComparison.OrdinalIgnoreCase));
    }

    public async Task<ArticleDetail?> DetailAsync(ContentScope scope, string path, CancellationToken token)
    {
        var data = await cache.ReadAsync(scope, token);
        var node = data.Nodes.FirstOrDefault(node => node.Type == "Article" &&
            string.Equals(node.Path, path, StringComparison.OrdinalIgnoreCase));
        var article = node is null ? null : data.Articles.FirstOrDefault(row => row.Id == node.Id);
        return article is null ? null : ArticleMapper.ToDetail(article, node!.Path);
    }

    #region listing-query
    public async Task<ListingPage> ListAsync(
        ContentScope scope, string? term, string? category, int page, int size, CancellationToken token)
    {
        ArgumentOutOfRangeException.ThrowIfLessThan(page, 1);
        ArgumentOutOfRangeException.ThrowIfLessThan(size, 1);
        var data = await cache.ReadAsync(scope, token);
        var query = data.Articles.Where(article =>
            (string.IsNullOrWhiteSpace(category) || string.Equals(article.Category, category.Trim(), StringComparison.OrdinalIgnoreCase)) &&
            (string.IsNullOrWhiteSpace(term) || article.Title.Contains(term.Trim(), StringComparison.OrdinalIgnoreCase) ||
                article.Summary.Contains(term.Trim(), StringComparison.OrdinalIgnoreCase)));
        var rows = query.OrderByDescending(article => article.Rank).ThenBy(article => article.Id).ToArray();
        var offset = (long)(page - 1) * size;
        var pageRows = offset >= rows.Length ? [] : rows.Skip((int)offset).Take(size);
        return new ListingPage(ToItems(data.Nodes, pageRows), rows.Length, page, size);
    }
    #endregion

    #region related-filter
    public async Task<IReadOnlyList<ListingItem>> RelatedAsync(ContentScope scope, int id, string category, CancellationToken token)
    {
        var data = await cache.ReadAsync(scope, token);
        var rows = data.Articles.Where(article => article.Id != id && article.Category == category)
            .OrderByDescending(article => article.Rank).ThenBy(article => article.Id).Take(2);
        return ToItems(data.Nodes, rows);
    }

    #endregion

    public async Task<IReadOnlyList<PageNode>> MenuAsync(ContentScope scope, int rootId, CancellationToken token)
    {
        var data = await cache.ReadAsync(scope, token);
        return data.Nodes.Where(node => node.ParentId == rootId && node.InMenu)
            .OrderBy(node => node.Order).ThenBy(node => node.Id).ToArray();
    }

    #region breadcrumb
    public async Task<IReadOnlyList<PageNode>> BreadcrumbAsync(ContentScope scope, int id, CancellationToken token)
    {
        var data = await cache.ReadAsync(scope, token);
        var nodes = data.Nodes.ToDictionary(node => node.Id);
        var trail = new List<PageNode>();
        var seen = new HashSet<int>();
        int? next = id;
        while (next is int nodeId)
        {
            if (!seen.Add(nodeId) || !nodes.TryGetValue(nodeId, out var node))
                return [];
            trail.Add(node);
            next = node.ParentId;
        }

        trail.Reverse();
        return trail;
    }
    #endregion

    private static ListingItem[] ToItems(PageNode[] nodes, IEnumerable<ArticleVersion> articles)
    {
        var paths = nodes.Where(node => node.Type == "Article").ToDictionary(node => node.Id, node => node.Path);
        return articles.Where(article => paths.ContainsKey(article.Id))
            .Select(article => new ListingItem(article.Id, article.Title, paths[article.Id])).ToArray();
    }
}
