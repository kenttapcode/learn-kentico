public static class Titles
{
    public static string Clean(string? value)
    {
        // title
        return "";
        // end title
    }
}

public sealed class Article
{
    public int Id { get; }
    public string Title { get; private set; }

    public Article(int id, string title)
    {
        if (id <= 0) throw new ArgumentOutOfRangeException(nameof(id));
        Id = id;
        Title = Titles.Clean(title);
    }

    public void Rename(string title)
    {
        // rename
        Title = title;
        // end rename
    }
}
