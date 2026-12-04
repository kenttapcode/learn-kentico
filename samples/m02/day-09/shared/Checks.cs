public static class Checks
{
    public static int Run(string command)
    {
        var seed = SampleData.Seed();
        var before = seed.ToArray();
        var extra = seed.Append(new Article(7, "Caching", true, 20)).ToArray();
        var results = command == "check-ids"
            ? new (string, bool)[] {
                ("lọc draft và sắp ID", Listing.PublishedIds(seed).SequenceEqual(new[] { 1, 3 })),
                ("giữ ID mới", Listing.PublishedIds(extra).SequenceEqual(new[] { 1, 3, 7 })),
                ("nguồn rỗng", Listing.PublishedIds([]).Length == 0) }
            : new (string, bool)[] {
                ("hai rank bằng nhau", Listing.Cards(seed).SequenceEqual(new[] { new ArticleCard(1, "Razor"), new ArticleCard(3, "Routing") })),
                ("ưu tiên rank trước ID", Listing.Cards(extra).Select(c => c.Id).SequenceEqual(new[] { 7, 1, 3 })),
                ("toàn draft", Listing.Cards(seed.Where(a => !a.Published)).Length == 0),
                ("nguồn rỗng", Listing.Cards([]).Length == 0) };
        var passed = true;
        foreach (var (name, ok) in results.Append(("giữ nguyên đầu vào", seed.SequenceEqual(before))))
        {
            Console.WriteLine($"{(ok ? "PASS" : "FAIL")}  {name}");
            passed &= ok;
        }
        return passed ? 0 : 1;
    }
}
