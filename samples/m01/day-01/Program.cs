if (args.Length == 0)
{
    #region demo-d01
    string site = "Corporate";
    Console.WriteLine($"{site} CMS");
    #endregion
    return 0;
}

switch (args[0])
{
    case "banner":
    {
        Check(Branding.Banner("Corporate") == "Corporate CMS" && Branding.Banner("News") == "News CMS", "Tên website");
        break;
    }
    case "runtime":
    {
        Check(RuntimeInfo.Label() == $".NET {Environment.Version.Major}", "Major runtime");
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
