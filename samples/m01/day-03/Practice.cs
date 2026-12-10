public static class Menu
{
    public static string Dispatch(string command)
    {
        // dispatch
        return "";
        // end dispatch
    }
}

public static class Lookup
{
    private static string FindTitle(int id)
    {
        if (id == 1) return "Razor";
        throw new KeyNotFoundException();
    }

    public static string Read(int id)
    {
        // recover
        return "";
        // end recover
    }
}
