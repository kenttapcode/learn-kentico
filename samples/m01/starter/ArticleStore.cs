namespace Corporate;

public sealed class ArticleStore
{
    private readonly Dictionary<int, Article> articles = new();
    public IEnumerable<Article> All => articles.Values;
    public Article? Find(int id) => articles.GetValueOrDefault(id);
    public bool Add(Article article) => articles.TryAdd(article.Id, article);

    public static ArticleStore Seed()
    {
        var store = new ArticleStore();
        store.Add(new Article(3, "Routing", true, 10));
        store.Add(new Article(2, "Preview", false, 99));
        store.Add(new Article(1, "Razor", true, 10));
        return store;
    }
}
