// read
public static class Data { public static Task<int> ReadAsync(TimeSpan delay,CancellationToken token) => Task.FromResult(0); }
// end read

// forward
public static class Service { public static Task<int> RunAsync(Func<CancellationToken,Task<int>> read,CancellationToken token) => Task.FromResult(0); }
// end forward
