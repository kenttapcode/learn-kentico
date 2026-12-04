using Corporate.Domain;
using Corporate.Services;
using Microsoft.Extensions.DependencyInjection;
if (args.Length == 0)
{
    #region demo-d13
    var services = new ServiceCollection();
    services.AddTransient<LegacyOrder>();
    using var provider = services.BuildServiceProvider();
    var legacy = provider.GetRequiredService<LegacyOrder>();
    Article[] rows = [new(3,10), new(1,10)];
    Console.WriteLine(string.Join(",", legacy.RankOnly(rows).Select(a=>a.Id)));
    #endregion
    return 0;
}

switch (args[0])
{
    case "order":
    {
        Article[] rows=[new(3,10),new(1,10),new(7,20)];
        Check(StableOrder.SortIds(rows).SequenceEqual([7,1,3]) && StableOrder.SortIds(rows.Reverse()).SequenceEqual([7,1,3]),"Khóa phụ");
        break;
    }
    case "boundary":
    {
        Check(ListingText.Format([7,1,3])==string.Join(Environment.NewLine,"#7","#1","#3") && ListingText.Format([])=="","Trách nhiệm format");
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
