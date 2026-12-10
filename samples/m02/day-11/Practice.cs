public static class Data
{
    public static async Task<int> ReadAsync(TimeSpan delay, CancellationToken token)
    {
        // read
        await Task.CompletedTask;
        return 0;
        // end read
    }
}

public static class Service
{
    public static Task<int> RunAsync(Func<CancellationToken, Task<int>> read, CancellationToken token)
    {
        // forward
        return Task.FromResult(0);
        // end forward
    }
}
