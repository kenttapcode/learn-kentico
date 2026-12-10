public static class Snapshot
{
    public static int[] PublicIds(IEnumerable<Article> rows)
    {
        // freeze
        return Array.Empty<int>();
        // end freeze
    }
}

public static class Pages
{
    public static int[] Read(IQueryable<Article> rows, int page, int size)
    {
        // page
        return Array.Empty<int>();
        // end page
    }
}
