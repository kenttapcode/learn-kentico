namespace Corporate.ContentModel;

public sealed record FieldSpec(string Code, string Type, bool Required, string Control);

public static class PageTypes
{
    #region article-fields
    public static IReadOnlyList<FieldSpec> LearningArticle { get; } =
    [
        new("Title", "Text(120)", true, "Text input"),
        new("Summary", "Long text", true, "Text area"),
        new("Body", "Long text", true, "Rich text"),
        new("CategoryCode", "Text(50)", true, "Drop-down"),
        new("Rank", "Integer", false, "Number input"),
        new("MediaUrl", "Text(450)", false, "Media selection"),
        new("Alt", "Text(120)", false, "Text input"),
        new("SeoTitle", "Text(120)", false, "Text input"),
        new("SeoDescription", "Long text", false, "Text area")
    ];
    #endregion

    public static IReadOnlyList<FieldSpec> LearningCategory { get; } =
    [
        new("Title", "Text(80)", true, "Text input"),
        new("Code", "Text(50)", true, "Text input")
    ];
}
