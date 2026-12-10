public static class Policy
{
    public static Func<Article, bool> Visible(bool includeDraft)
    {
        // policy
        return article => false;
        // end policy
    }
}

public static class Filters
{
    public static List<int> Keep(this IEnumerable<Article> rows, Func<Article, bool> test)
    {
        // keep
        return new List<int>();
        // end keep
    }
}
