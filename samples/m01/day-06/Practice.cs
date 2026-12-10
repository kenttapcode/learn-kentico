public static class Search
{
    public static string Title(IReadOnlyDictionary<int, string> rows, int id)
    {
        // find
        return "";
        // end find
    }
}

public static class Store
{
    public static bool Create(Dictionary<int, string> rows, int id, string title)
    {
        return rows.TryAdd(id, title);
    }

    public static List<int> ListIds(Dictionary<int, string> rows)
    {
        var ids = new List<int>(rows.Keys);
        ids.Sort();
        return ids;
    }

    public static bool Edit(Dictionary<int, string> rows, int id, string title)
    {
        // store
        return false;
        // end store
    }
}
