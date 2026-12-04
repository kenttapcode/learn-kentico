using CMS.DocumentEngine;
using Kentico.Content.Web.Mvc;

namespace Corporate.Content.Kentico13;

public sealed class KenticoContentExamples(
    IPageRetriever pages, IPageDataContextRetriever context, IPageUrlRetriever urls)
{
    #region kentico-page-context
    public TreeNode CurrentPage() => context.Retrieve<TreeNode>().Page;

    public string PagePath(TreeNode page) => urls.Retrieve(page).RelativePath;
    #endregion

    #region kentico-listing
    public Task<IEnumerable<TreeNode>> ListingAsync(int page, int size, CancellationToken token)
    {
        ArgumentOutOfRangeException.ThrowIfLessThan(page, 1);
        ArgumentOutOfRangeException.ThrowIfLessThan(size, 1);
        return pages.RetrieveAsync(KenticoArticleRepository.ArticleType,
            query => query.Path(KenticoArticleRepository.ListingPath, PathTypeEnum.Children)
                .CheckPermissions()
                .Columns("NodeID", "NodeAliasPath", "DocumentName", "Title", "Rank")
                .OrderBy("Rank DESC, NodeID ASC")
                .Page(page - 1, size),
            cancellationToken: token);
    }
    #endregion

    #region kentico-map
    public ArticleDetail MapDetail(TreeNode page)
    {
        var row = new ArticleVersion(page.NodeID, page.GetStringValue("Title", page.DocumentName),
            page.GetStringValue("Summary", ""), page.GetStringValue("Body", ""),
            page.GetStringValue("CategoryCode", ""), page.GetIntegerValue("Rank", 0),
            page.GetStringValue("SeoTitle", ""), page.GetStringValue("SeoDescription", ""),
            page.GetStringValue("MediaUrl", ""), page.GetStringValue("Alt", ""));
        return ArticleMapper.ToDetail(row, PagePath(page));
    }
    #endregion
}
