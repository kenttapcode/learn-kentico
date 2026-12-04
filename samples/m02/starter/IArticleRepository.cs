namespace Corporate;

public interface IArticleRepository
{
    Task<IReadOnlyList<Article>> ReadAsync(CancellationToken token);
}

public sealed class MemoryRepository(ArticleStore store) : IArticleRepository
{
    public async Task<IReadOnlyList<Article>> ReadAsync(CancellationToken token)
    {
        // Mô phỏng thời gian chờ I/O để quan sát hủy khi bấm Ctrl+C.
        await Task.Delay(50, token);
        return store.All.ToArray();
    }
}
