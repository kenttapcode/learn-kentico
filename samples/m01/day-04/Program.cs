if (args.Length == 0)
{
    #region demo-d04
    var article = new DemoArticle(3, "Routing");
    var editor = article;
    editor.Title = "URL";
    Console.WriteLine($"{article.Id} | {article.Title}");
    #endregion
    return 0;
}

switch (args[0])
{
    case "title":
    {
        Check(Titles.Clean(" Razor ") == "Razor", "Trim");
        try { Titles.Clean("  "); throw new InvalidOperationException("Đã nhận tên trống"); }
        catch (ArgumentException) { }
        break;
    }
    case "rename":
    {
        var a = new Article(3, "Routing");
        try { a.Rename(" "); throw new InvalidOperationException("Thiếu validation"); } catch (ArgumentException) { }
        Check(a.Title == "Routing", "Tên cũ");
        a.Rename(" URL ");
        Check(a.Id == 3 && a.Title == "URL", "Đổi tên");
        try { _ = new Article(0,"X"); throw new InvalidOperationException("ID"); } catch (ArgumentOutOfRangeException) { }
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
