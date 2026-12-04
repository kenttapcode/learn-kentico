public static class Listing
{
    public static int[] PublishedIds(IEnumerable<Article> articles) =>
        articles.Where(a => a.Published).OrderBy(a => a.Id).Select(a => a.Id).ToArray();

    public static ArticleCard[] Cards(IEnumerable<Article> articles) =>
        articles.Where(a => a.Published)
                .OrderByDescending(a => a.Rank)
                .ThenBy(a => a.Id)
                .Select(a => new ArticleCard(a.Id, a.Title))
                .ToArray();
}
