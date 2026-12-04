if (args.Length == 0)
{
    #region demo-d11
    using var source = new CancellationTokenSource();
    Task pending = Task.Delay(TimeSpan.FromMinutes(1), source.Token);
    source.Cancel();
    try { await pending; }
    catch (OperationCanceledException) { Console.WriteLine("CANCELED"); }
    #endregion
    return 0;
}

switch (args[0])
{
    case "read":
    {
        Check(await Data.ReadAsync(TimeSpan.FromMilliseconds(1),default)==3,"Kết quả");
        try { await Data.ReadAsync(TimeSpan.FromMilliseconds(1),new CancellationToken(true)); throw new InvalidOperationException("Thiếu hủy"); } catch (OperationCanceledException) { }
        break;
    }
    case "forward":
    {
        using var cts = new CancellationTokenSource();
        var pending = Service.RunAsync(async token => { Check(token==cts.Token,"Khác token"); await Task.Delay(Timeout.Infinite,token); return 1; },cts.Token);
        cts.Cancel();
        try { await pending.WaitAsync(TimeSpan.FromSeconds(2)); throw new InvalidOperationException("Phải hủy"); } catch (OperationCanceledException) { }
        break;
    }
    default:
        Console.Error.WriteLine("Lệnh kiểm không hợp lệ.");
        return 2;
}
Console.WriteLine("PASS");
return 0;

static void Check(bool condition, string message)
{
    if (!condition) throw new InvalidOperationException(message);
}
