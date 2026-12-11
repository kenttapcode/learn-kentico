if (args.Length == 0)
{
    #region demo-d03
    foreach (string command in new[] { "oops", "list" })
    {
        if (command == "list")
            Console.WriteLine("Danh sách");
        else
            Console.WriteLine("Lệnh lạ");
    }
    #endregion
    return 0;
}

switch (args[0])
{
    case "dispatch":
    {
        Check(Menu.Dispatch("oops") == "UNKNOWN" && Menu.Dispatch(" LIST ") == "LIST" && Menu.Dispatch("quit") == "QUIT", "Chuỗi lệnh");
        break;
    }
    case "recover":
    {
        Check(Lookup.Read(99) == "MISSING", "ID thiếu");
        Check(Lookup.Read(1) == "Razor", "Lần đọc kế");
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
