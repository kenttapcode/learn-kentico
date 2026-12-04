if (args.Length == 0)
{
    #region demo-d02
    string? raw = "007";
    bool parsed = int.TryParse(raw, out int id);
    Console.WriteLine($"{parsed} | {id}");
    #endregion
    return 0;
}

switch (args[0])
{
    case "parse":
    {
        foreach (string? raw in new string?[] { null, "", "abc", "0", "-2" })
            Check(ArticleInput.ReadId(raw) is null, "ID không hợp lệ");
        Check(ArticleInput.ReadId("007") == 7, "ID 7");
        break;
    }
    case "date":
    {
        Check(Publication.Label(null) == "Draft", "Thiếu ngày");
        Check(Publication.Label(new DateTime(2026, 3, 5)) == "2026-03-05", "Ngày đăng");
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
