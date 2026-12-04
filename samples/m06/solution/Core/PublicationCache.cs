using System.Collections.Concurrent;

namespace Corporate.Content;

public sealed class PublicationCache(IContentSource source)
{
    private readonly ConcurrentDictionary<(string Site, string Culture), Lazy<Task<ContentSnapshot>>> snapshots = new();

    public async Task<ContentSnapshot> ReadAsync(ContentScope scope, CancellationToken token)
    {
        token.ThrowIfCancellationRequested();
        if (scope.Mode == Visibility.Preview)
            return await source.ReadAsync(scope, token);

        var key = (scope.Site, scope.Culture);
        var pending = snapshots.GetOrAdd(key, _ => new Lazy<Task<ContentSnapshot>>(
            () => source.ReadAsync(scope, CancellationToken.None)));
        try
        {
            return await pending.Value.WaitAsync(token);
        }
        catch when (!token.IsCancellationRequested)
        {
            snapshots.TryRemove(new KeyValuePair<(string, string), Lazy<Task<ContentSnapshot>>>(key, pending));
            throw;
        }
    }

    #region fixture-invalidation
    public void Invalidate(string site, string culture)
    {
        snapshots.TryRemove((site, culture), out _);
    }
    #endregion
}
