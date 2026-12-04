if (args.Length == 0)
{
    #region demo-d10
    var ids = new List<int> { 3, 1 };
    var query = ids.Where(id => id > 1);
    var snapshot = query.ToArray();
    ids.Add(4);
    Console.WriteLine(string.Join(",", query));
    Console.WriteLine(string.Join(",", snapshot));
    #endregion
    return 0;
}

switch (args[0])
{
    case "freeze":
    {
        var rows = new List<Article> {new(3,true,1),new(2,false,1)};
        var saved = Snapshot.PublicIds(rows);
        rows.Add(new(4,true,2));
        Check(saved.SequenceEqual([3]),"Snapshot");
        break;
    }
    case "page":
    {
        var rows = new Article[] {new(3,true,10),new(2,false,99),new(1,true,10),new(7,true,20)}.AsQueryable();
        Check(Pages.Read(rows,1,2).SequenceEqual([7,1]) && Pages.Read(rows,2,2).SequenceEqual([3]) && Pages.Read(rows,3,2).Length==0,"Phân trang");
        try { Pages.Read(rows,0,2); throw new InvalidOperationException("Page 0"); } catch (ArgumentOutOfRangeException) { }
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
