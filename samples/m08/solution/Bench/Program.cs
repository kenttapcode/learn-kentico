using System.Diagnostics;
using Corporate.Builder;
using Corporate.Content;
using Corporate.Release;

await Measure("M07", (source, cache) => new RecentArticles(source, cache));
await Measure("M08", (_, cache) => new CategoryArticles(new ContentFeatures(cache)));

#region measure
static async Task Measure(string label, Func<CountedSource, PublicationCache, ILandingArticles> create)
{
    const string culture = "vi-VN";
    var source = new CountedSource(new FixtureSource());
    var cache = new PublicationCache(source);
    var widget = create(source, cache);
    var config = new Articles("demo", 2);
    var cold = Stopwatch.StartNew();
    var first = await widget.LoadAsync(culture, config, default);
    cold.Stop();
    int coldReads = source.Reads;

    var warm = Stopwatch.StartNew();
    var second = await widget.LoadAsync(culture, config, default);
    warm.Stop();
    if (!first.Select(row => row.Id).SequenceEqual(second.Select(row => row.Id)))
        throw new InvalidOperationException("The result changed with the same seed.");
    Console.WriteLine(FormattableString.Invariant(
        $"{label}: cold={coldReads}; warm={source.Reads - coldReads}; ids={string.Join(",", first.Select(row => row.Id))}; timing-ms={cold.Elapsed.TotalMilliseconds:F3}/{warm.Elapsed.TotalMilliseconds:F3}"));
}
#endregion

sealed class CountedSource(IContentSource source) : IContentSource
{
    public int Reads { get; private set; }

    public Task<ContentSnapshot> ReadAsync(ContentScope scope, CancellationToken token)
    {
        Reads++;
        return source.ReadAsync(scope, token);
    }
}
