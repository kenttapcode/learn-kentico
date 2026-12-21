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
    case "compare":
    {
        foreach (string? raw in new string?[] { null, "", "abc", "0", "-2", "007" })
        {
            bool parsed = int.TryParse(raw, out int id);
            string input = raw is null ? "null" : $"\"{raw}\"";
            Console.WriteLine($"{input} | {parsed} | {id}");
        }
        return 0;
    }
    case "show-date":
    {
        #region demo-d02-dates
        DateTime? date = null;
        Console.WriteLine(date.HasValue);

        date = new DateTime(2026, 3, 5);
        if (date.HasValue)
        {
            Console.WriteLine(date.Value.Year);
        }
        #endregion
        return 0;
    }
    case "parse":
    {
        foreach (string? raw in new string?[] { null, "", "abc", "0", "-2" })
        {
            string input = raw is null ? "null" : $"\"{raw}\"";
            Check(ArticleInput.ReadId(raw) is null, $"ReadId({input}) phải trả null");
        }
        Check(ArticleInput.ReadId("007") == 7, "ReadId(\"007\") phải trả 7");
        Check(ArticleInput.ReadId("12") == 12, "ReadId(\"12\") phải trả 12");
        break;
    }
    case "date":
    {
        Check(Publication.Label(null) == "Draft", "Label(null) phải trả Draft");
        Check(Publication.Label(new DateTime(2026, 3, 5)) == "2026-03-05", "Ngày đăng phải là 2026-03-05");
        Check(Publication.Label(new DateTime(2027, 12, 1)) == "2027-12-01", "Ngày đăng phải là 2027-12-01");
        break;
    }
    default:
        Console.Error.WriteLine("Lệnh kiểm không hợp lệ.");
        return 2;
}
if (Environment.ExitCode == 0) Console.WriteLine("PASS");
return Environment.ExitCode;

static void Check(bool condition, string message)
{
    if (condition) return;
    Console.Error.WriteLine($"FAIL · {message}");
    Environment.ExitCode = 1;
}
