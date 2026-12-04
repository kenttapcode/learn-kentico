if (args.Length == 0)
{
    #region demo-d08
    Func<Article, bool> visible = article => article.Published;
    Console.WriteLine(visible(new Article(2, false)));
    Console.WriteLine(visible(new Article(3, true)));
    #endregion
    return 0;
}

switch (args[0])
{
    case "policy":
    {
        Check(Policy.Visible(true)(new Article(2,false)) && !Policy.Visible(false)(new Article(2,false)) && Policy.Visible(false)(new Article(3,true)),"Phạm vi");
        break;
    }
    case "keep":
    {
        Article[] rows = [new(3,true), new(2,false), new(1,true)];
        Check(rows.Keep(a=>a.Published).SequenceEqual([3,1]) && rows.Keep(a=>a.Id<3).SequenceEqual([2,1]),"Đổi predicate");
        Check(Array.Empty<Article>().Keep(a=>true).Count==0,"Nguồn rỗng");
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
