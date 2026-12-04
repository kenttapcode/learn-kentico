if (args.Length == 0)
{
    #region demo-d05
    IFormatter formatter = new TitleFormatter();
    Console.WriteLine(formatter.Format(new Article(1, "Razor")));
    #endregion
    return 0;
}

switch (args[0])
{
    case "audit":
    {
        Check(new AuditFormatter().Format(new Article(3,"Routing")) == "3 Routing", "Dòng audit");
        break;
    }
    case "render":
    {
        var a = new Article(1,"Razor");
        Check(Render.Line(a,new TitleFormatter()) == "Razor" && Render.Line(a,new AuditFormatter()) == "1 Razor", "Hai formatter");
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
