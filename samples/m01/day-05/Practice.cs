// audit
public sealed class AuditFormatter : IFormatter { public string Format(Article article) => ""; }
// end audit

// render
public static class Render { public static string Line(Article article, IFormatter formatter) => ""; }
// end render
