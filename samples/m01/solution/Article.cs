namespace Corporate;

public sealed class Article
{
    public int Id { get; }
    public string Title { get; private set; }
    public bool Published { get; }
    public int Rank { get; }

    public Article(int id, string title, bool published = false, int rank = 0)
    {
        if (id <= 0) throw new ArgumentOutOfRangeException(nameof(id));
        Id = id;
        Title = Clean(title);
        Published = published;
        Rank = rank;
    }

    public void Rename(string title) => Title = Clean(title);

    private static string Clean(string title)
    {
        if (string.IsNullOrWhiteSpace(title)) throw new ArgumentException("TITLE");
        return title.Trim();
    }
}
