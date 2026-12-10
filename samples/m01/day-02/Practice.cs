public static class ArticleInput
{
    public static int? ReadId(string? raw)
    {
        // parse
        return null;
        // end parse
    }
}

public static class Publication
{
    private static string Format(DateTime value)
    {
        return value.ToString("yyyy-MM-dd", System.Globalization.CultureInfo.InvariantCulture);
    }

    public static string Label(DateTime? date)
    {
        // date
        return "";
        // end date
    }
}
