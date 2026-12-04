namespace Corporate.Builder;

public abstract record Widget(string InstanceId);
public sealed record Hero(string Id, string Title, string? Image, string? Alt) : Widget(Id);
public sealed record FaqItem(string Question, string Answer);
public sealed record Faq(string Id, IReadOnlyList<FaqItem> Items) : Widget(Id);
public sealed record Cta(string Id, string Label, string? Target) : Widget(Id);
public sealed record ImageText(string Id, string Heading, string Text, string? Image, string? Alt) : Widget(Id);
public sealed record Articles(string Id, int Limit, string? Category = null) : Widget(Id);

public sealed record Zone(string Id, IReadOnlyList<Widget> Widgets);
public sealed record Section(string Id, IReadOnlyList<Zone> Zones);
public sealed record Area(string Id, IReadOnlyList<Section> Sections);
public sealed record LandingPlan(string Template, string Culture, string Title, Area Main);

public static class LandingPlans
{
    #region editable-area
    public static LandingPlan Create(string template, string culture, bool alternateOrder)
    {
        var hero = new Section("hero", [
            new Zone("lead", [new Hero("hero-a", "Corporate Website", null, null)]),
            new Zone("aside", [new Hero("hero-b", "Corporate Lab", "/_content/BuilderWeb/media/layout.png", "Sơ đồ hai cột của landing page")])
        ]);

        var information = new Section("information", [
            new Zone("story", [new ImageText("story-a", "Câu chuyện", "Thông tin từ một widget độc lập.",
                "/_content/BuilderWeb/media/layout.png", "Hai vùng nội dung nằm cạnh nhau")]),
            new Zone("actions", [
                new Faq("faq-a", [new("1. Tôi bắt đầu ở đâu?", "Mở chương trình."),
                    new("2. Tôi liên hệ thế nào?", "Dùng form ở cuối trang.")]),
                new Cta("cta-contact", "Liên hệ", $"/{culture}/{template}#contact"),
                new Cta("cta-empty", "Liên kết đang chuẩn bị", null)
            ])
        ]);

        var listing = new Section("listing", [new Zone("main", [new Articles("latest", 2)])]);
        IReadOnlyList<Section> sections = template == "content"
            ? [listing]
            : alternateOrder ? [information, hero, listing] : [hero, information, listing];
        return new LandingPlan(template, culture, template == "content" ? "Content" : "Landing",
            new Area("corporate-main", sections));
    }
    #endregion
}

public static class WidgetRules
{
    public static string? LocalTarget(string? value) =>
        !string.IsNullOrWhiteSpace(value) && value.StartsWith('/') &&
        !value.StartsWith("//", StringComparison.Ordinal) && !value.Contains('\\') &&
        !value.Any(char.IsControl) ? value : null;

    public static int TakeLimit(int limit) => Math.Clamp(limit, 1, 6);
}
