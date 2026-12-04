using CMS.DocumentEngine;
using Corporate;
using Kentico.Content.Web.Mvc;

namespace Corporate.Content.Kentico13;

// Dùng trong live site đã có Kentico middleware và request context.
public sealed class KenticoArticleRepository(IPageRetriever pages) : IArticleRepository
{
    public const string ArticleType = "Learning.Article";
    public const string ListingPath = "/Articles";

    #region kentico-retrieval
    public async Task<IReadOnlyList<Article>> ReadAsync(CancellationToken token)
    {
        var result = await pages.RetrieveAsync(ArticleType,
            query => query.Path(ListingPath, PathTypeEnum.Children).CheckPermissions(),
            cancellationToken: token);
        return result.Select(page => new Article(page.NodeID, page.GetStringValue("Title", page.DocumentName),
            page.IsPublished, page.GetIntegerValue("Rank", 0))).ToArray();
    }
    #endregion
}
