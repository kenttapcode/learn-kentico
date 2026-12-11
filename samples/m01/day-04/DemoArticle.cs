public sealed class DemoArticle
{
    public int Id { get; }
    public string Title { get; set; }

    public DemoArticle(int id, string title)
    {
        Id = id;
        Title = title;
    }
}
