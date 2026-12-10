// Nhánh này in runtime đang thực thi khi bạn chạy dotnet run -- runtime.
if (args.Contains("runtime"))
{
    Console.WriteLine($".NET {Environment.Version}");
    return;
}

#region demo-d01
Console.WriteLine("Corporate CMS");
#endregion
