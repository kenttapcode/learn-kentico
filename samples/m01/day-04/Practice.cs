// title
public static class Titles { public static string Clean(string? value) => ""; }
// end title

// rename
public sealed class Article(int id, string title)
{
    public int Id { get; } = id;
    public string Title { get; private set; } = title;
    public void Rename(string title) { }
}
// end rename
