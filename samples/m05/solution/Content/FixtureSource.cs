namespace Corporate.Content;

public sealed class FixtureSource : IContentSource
{
    private readonly object gate = new();
    private readonly Dictionary<(string, string), ContentSnapshot> published = new()
    {
        [("corporate", "vi-VN")] = Vietnamese(),
        [("corporate", "en-US")] = English(),
        [("partner", "vi-VN")] = new([new(1, null, 0, true, "Đối tác", "/vi-VN/partner", "Page")], [])
    };
    private readonly ArticleVersion[] drafts =
    [
        new(1, "Razor · bản nháp", "Dự kiến chỉnh sửa.", "Nội dung chưa công bố.", "web", 10),
        new(2, "Preview", "Bài mới đang viết.", "Chỉ dùng trong nhánh preview fixture.", "cms", 99)
    ];

    #region fixture-read
    public Task<ContentSnapshot> ReadAsync(ContentScope scope, CancellationToken token)
    {
        token.ThrowIfCancellationRequested();
        lock (gate)
        {
            if (!published.TryGetValue((scope.Site, scope.Culture), out var current))
                return Task.FromResult(ContentSnapshot.Empty);

            var rows = current.Articles;
            var nodes = current.Nodes;
            if (scope is { Site: "corporate", Culture: "vi-VN", Mode: Visibility.Preview })
            {
                rows = rows.Where(row => !drafts.Any(draft => draft.Id == row.Id)).Concat(drafts).ToArray();
                nodes = nodes.Append(new(2, 11, 5, false, "Preview", "/vi-VN/articles/preview", "Article")).ToArray();
            }
            return Task.FromResult(new ContentSnapshot([.. nodes], [.. rows]));
        }
    }
    #endregion

    public void SimulatePublish(ContentScope scope, ArticleVersion article)
    {
        lock (gate)
        {
            var key = (scope.Site, scope.Culture);
            var current = published[key];
            if (!current.Nodes.Any(node => node.Type == "Article" && node.Id == article.Id))
                throw new ArgumentException("Fixture publish requires an existing article.", nameof(article));
            published[key] = current with
            {
                Articles = current.Articles.Select(row => row.Id == article.Id ? article : row).ToArray(),
                Nodes = current.Nodes.Select(node => node.Id == article.Id ? node with { Title = article.Title } : node).ToArray()
            };
        }
    }

    private static ContentSnapshot Vietnamese() => new(
    [
        new(10, null, 0, true, "Trang chủ", "/vi-VN", "Page"),
        new(12, 10, 1, true, "Giới thiệu", "/vi-VN/about", "Page"),
        new(11, 10, 2, true, "Bài viết", "/vi-VN/articles", "Page"),
        new(13, 11, 0, false, "Tài nguyên", "/vi-VN/articles/resources", "Page"),
        new(3, 11, 1, false, "Routing", "/vi-VN/articles/routing", "Article"),
        new(1, 11, 2, false, "Razor", "/vi-VN/articles/razor", "Article"),
        new(7, 11, 3, false, "Razor", "/vi-VN/articles/razor-notes", "Article"),
        new(8, 11, 4, false, "Kentico", "/vi-VN/articles/kentico", "Article")
    ],
    [
        new(3, "Routing", "Tuyến URL cho trang.", "Đi từ URL đến endpoint.", "web", 10, "Routing và MVC"),
        new(1, "Razor", "Ví dụ Razor tại Việt Nam.", "Render model trên server.", "web", 10),
        new(7, "Razor", "Ghi chú về partial.", "Partial nhận model nhỏ.", "web", 20),
        new(8, "Kentico", "Mô hình trang và trường.", "Trang có các trường nghiệp vụ.", "cms", 5)
    ]);

    private static ContentSnapshot English() => new(
    [
        new(10, null, 0, true, "Home", "/en-US", "Page"),
        new(12, 10, 1, true, "About", "/en-US/about", "Page"),
        new(11, 10, 2, true, "Articles", "/en-US/articles", "Page"),
        new(3, 11, 1, false, "Routing guide", "/en-US/articles/routing", "Article"),
        new(1, 11, 2, false, "Razor guide", "/en-US/articles/razor", "Article")
    ],
    [
        new(3, "Routing guide", "Routes and endpoints.", "Resolve the URL.", "web", 10),
        new(1, "Razor guide", "Rendering on the server.", "Pass a small view model.", "web", 10)
    ]);
}
