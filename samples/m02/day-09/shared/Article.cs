public sealed record Article(int Id, string Title, bool Published, int Rank);
public sealed record ArticleCard(int Id, string Title);

public static class SampleData
{
    public static Article[] Seed() =>
    [
        new(3, "Routing", true, 10),
        new(2, "Preview", false, 99),
        new(1, "Razor", true, 10)
    ];
}
