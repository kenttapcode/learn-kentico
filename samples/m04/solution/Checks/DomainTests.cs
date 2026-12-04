using Corporate;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace CorporateMvc.Tests;

[TestClass]
public sealed class DomainTests
{
    #region domain-test
    [TestMethod]
    public void BlankTitleIsRejectedBeforeStateChanges()
    {
        var article = new Article(1, "Razor", true, 10);
        Assert.ThrowsExactly<ArgumentException>(() => article.Rename("  "));
        Assert.AreEqual("Razor", article.Title);
        Assert.AreEqual(1, article.Id);
    }
    #endregion

    [TestMethod]
    public async Task ReusedServicePassesTokenAndFiltersDraft()
    {
        using var source = new CancellationTokenSource();
        var repository = new Fixture();
        var cards = await new ArticleService(repository).PageAsync("", 1, 2, source.Token);
        Assert.AreEqual(source.Token, repository.Token);
        CollectionAssert.AreEqual(new[] { 1, 3 }, cards.Select(a => a.Id).ToArray());
    }

    private sealed class Fixture : IArticleRepository
    {
        public CancellationToken Token { get; private set; }
        public Task<IReadOnlyList<Article>> ReadAsync(CancellationToken token)
        {
            Token = token;
            return Task.FromResult<IReadOnlyList<Article>>(
                [new(3,"Routing",true,10), new(2,"Preview",false,99), new(1,"Razor",true,10)]);
        }
    }
}
