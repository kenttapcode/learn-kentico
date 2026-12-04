using CMS.DocumentEngine;
using Corporate.Builder;
using Corporate.Content;
using Corporate.Content.Kentico13;
using Kentico.Content.Web.Mvc;
using Kentico.PageBuilder.Web.Mvc;
using Microsoft.AspNetCore.Mvc;

namespace Corporate.KenticoBuilder;

public sealed class ArticlesWidget(
    IPageRetriever pages, IPageUrlRetriever urls) : ViewComponent
{
    public async Task<IViewComponentResult> InvokeAsync(ComponentViewModel<ArticlesProperties> model)
    {
        var config = model.Properties;
        var rows = await pages.RetrieveAsync(KenticoArticleRepository.ArticleType, query =>
        {
            query.Path(KenticoArticleRepository.ListingPath, PathTypeEnum.Children)
                .CheckPermissions().Published()
                .OrderBy("Rank DESC, NodeID ASC").TopN(WidgetRules.TakeLimit(config.Limit));
            if (!string.IsNullOrWhiteSpace(config.Category))
                query.WhereEquals("CategoryCode", config.Category);
        }, cancellationToken: HttpContext.RequestAborted);
        var items = rows.Select(row => new ListingItem(row.NodeID, row.GetStringValue("Title", row.DocumentName),
            urls.Retrieve(row).RelativePath)).ToArray();
        return View("~/Views/Shared/KxWidgets/Articles.cshtml", items);
    }
}
