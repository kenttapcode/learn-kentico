namespace Corporate.Content;

public enum Visibility { Published, Preview }

public sealed record ContentScope(string Site, string Culture, Visibility Mode);

public sealed record PageNode(int Id, int? ParentId, int Order, bool InMenu, string Title, string Path, string Type);

public sealed record ArticleVersion(
    int Id, string Title, string Summary, string Body, string Category, int Rank,
    string? SeoTitle = null, string? SeoDescription = null, string? MediaUrl = null, string? Alt = null);

public sealed record ContentSnapshot(PageNode[] Nodes, ArticleVersion[] Articles)
{
    public static ContentSnapshot Empty => new([], []);
}

public interface IContentSource
{
    Task<ContentSnapshot> ReadAsync(ContentScope scope, CancellationToken token);
}

public sealed record ArticleDetail(
    int Id, string Title, string Summary, string Body, string Category, string SeoTitle,
    string SeoDescription, string? MediaUrl, string Alt, string Path);

public static class ArticleMapper
{
    #region detail-mapping
    public static ArticleDetail ToDetail(ArticleVersion article, string path)
    {
        string seoTitle = string.IsNullOrWhiteSpace(article.SeoTitle) ? article.Title : article.SeoTitle;
        string seoDescription = string.IsNullOrWhiteSpace(article.SeoDescription) ? article.Summary : article.SeoDescription;
        string? media = string.IsNullOrWhiteSpace(article.MediaUrl) ? null : article.MediaUrl;
        return new ArticleDetail(article.Id, article.Title, article.Summary, article.Body, article.Category,
            seoTitle, seoDescription, media, article.Alt ?? "", path);
    }
    #endregion
}
