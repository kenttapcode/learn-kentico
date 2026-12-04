if (args.Length == 0)
{
    #region demo-d06
    var titles = new Dictionary<int, string> { [1] = "Razor" };
    bool added = titles.TryAdd(1, "Draft");
    Console.WriteLine($"{added} | {titles[1]} | {titles.Count}");
    #endregion
    return 0;
}

switch (args[0])
{
    case "find":
    {
        var rows = new Dictionary<int,string> { [1]="Razor" };
        Check(Search.Title(rows,1)=="Razor" && Search.Title(rows,9)=="MISSING" && rows.Count==1,"Lookup");
        break;
    }
    case "store":
    {
        var rows = new Dictionary<int,string>();
        Check(Store.Create(rows,1,"A") && Store.Create(rows,3,"B"),"Tạo hai bài");
        Check(!Store.Create(rows,1,"X") && !Store.Edit(rows,9,"X") && Store.Edit(rows,3,"C"),"Sửa");
        Check(rows.Count==2 && rows[1]=="A" && rows[3]=="C","Dữ liệu cuối");
        Check(Store.ListIds(rows).SequenceEqual([1,3]),"Danh sách ID đã sắp");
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
