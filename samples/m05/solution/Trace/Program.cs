using Corporate;
using Corporate.Content;
using Corporate.ContentModel;

var source = new FixtureSource();
var scope = new ContentScope("corporate", "vi-VN", Visibility.Published);
var data = await source.ReadAsync(scope, default);
switch (args.FirstOrDefault())
{
    case "tree":
        foreach (var node in data.Nodes.OrderBy(node => node.ParentId).ThenBy(node => node.Order))
            Console.WriteLine($"{scope.Site} | {node.Id} | {node.ParentId?.ToString() ?? "root"} | {node.Order} | {node.Path}");
        break;
    case "model":
        foreach (var item in PageTypes.LearningArticle)
            Console.WriteLine($"{item.Code} | {item.Type} | {(item.Required ? "required" : "optional")} | {item.Control}");
        break;
    case "map":
        var row = data.Articles.Single(item => item.Id == 1);
        var page = data.Nodes.Single(item => item.Id == row.Id);
        var renamed = ArticleMapper.ToDetail(row with { Title = "Razor mới" }, page.Path);
        Console.WriteLine($"Before: {row.Title}; After: {renamed.Title}; SEO: {renamed.SeoTitle}");
        break;
    case "retrieve":
        var service = new ArticleService(new FixtureArticleRepository(source, scope));
        var cards = await service.PageAsync("", 1, 2, default);
        Console.WriteLine(string.Join(",", cards.Select(item => item.Id)));
        break;
    case "media":
        var publicPage = data.Articles.Single(item => item.Id == 1);
        var editor = await source.ReadAsync(scope with { Mode = Visibility.Preview }, default);
        var article = editor.Articles.Single(item => item.Id == 1);
        Console.WriteLine($"Public: {publicPage.Title}; Editor fixture: {article.Title}; Media: {article.MediaUrl ?? "(fallback)"}");
        break;
    default:
        Console.WriteLine("M05 fixtures: tree, model, map, retrieve, media");
        break;
}
