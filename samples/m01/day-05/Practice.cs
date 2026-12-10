public sealed class AuditFormatter : IFormatter
{
    public string Format(Article article)
    {
        // audit
        return "";
        // end audit
    }
}

public static class Render
{
    public static string Line(Article article, IFormatter formatter)
    {
        // render
        return "";
        // end render
    }
}
