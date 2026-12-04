using Corporate;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Corporate.Tests;

[TestClass]
public sealed class ListingTests
{
    private sealed class Stub(params Article[] items) : IArticleRepository
    {
        public Task<IReadOnlyList<Article>> ReadAsync(CancellationToken token) => Task.FromResult<IReadOnlyList<Article>>(items);
    }

    [TestMethod]
    public async Task ListingFiltersBeforeStablePaging()
    {
        var service = new ArticleService(new Stub(new(3,"Routing",true,10), new(2,"Preview",false,99),
            new(1,"Razor",true,10), new(7,"Razor",true,20)));
        var first = await service.PageAsync("", 1, 2, default);
        var second = await service.PageAsync("", 2, 2, default);
        CollectionAssert.AreEqual(new[] { 7, 1 }, first.Select(a => a.Id).ToArray());
        CollectionAssert.AreEqual(new[] { 3 }, second.Select(a => a.Id).ToArray());
        var filtered = await service.PageAsync("RAZ", 1, 5, default);
        CollectionAssert.AreEqual(new[] { 7, 1 }, filtered.Select(a => a.Id).ToArray());
        Assert.AreEqual(0, (await service.PageAsync("xyz",1,1,default)).Length);
    }

    [TestMethod]
    public async Task CancelsPendingRepositoryRead()
    {
        using var source = new CancellationTokenSource();
        var repo = new WaitingRepo();
        var service = new ArticleService(repo);
        var pending = service.PageAsync("",1,1,source.Token);
        Assert.AreEqual(source.Token, repo.Received);
        source.Cancel();
        try
        {
            await pending.WaitAsync(TimeSpan.FromSeconds(2));
            Assert.Fail("Expected cancellation");
        }
        catch (OperationCanceledException) when (pending.IsCanceled) { }
    }

    private sealed class WaitingRepo : IArticleRepository
    {
        public CancellationToken Received { get; private set; }
        public async Task<IReadOnlyList<Article>> ReadAsync(CancellationToken token)
        {
            Received = token;
            await Task.Delay(Timeout.Infinite,token);
            return [];
        }
    }
}
