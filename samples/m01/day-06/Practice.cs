// find
public static class Search { public static string Title(IReadOnlyDictionary<int,string> rows, int id) => ""; }
// end find

// store
public static class Store
{
    public static bool Create(Dictionary<int,string> rows,int id,string title) => false;
    public static bool Edit(Dictionary<int,string> rows,int id,string title) => false;
    public static List<int> ListIds(Dictionary<int,string> rows) => [];
}
// end store
