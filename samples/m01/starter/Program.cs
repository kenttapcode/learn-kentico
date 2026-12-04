using Corporate;

Console.InputEncoding = System.Text.Encoding.UTF8;
Console.OutputEncoding = System.Text.Encoding.UTF8;
var store = ArticleStore.Seed();
Console.WriteLine("Article Manager");
string? line;
while ((line = Console.ReadLine()) is not null && !line.Trim().Equals("quit", StringComparison.OrdinalIgnoreCase))
{
    Console.WriteLine(EditorCommands.Execute(store, line));
}
