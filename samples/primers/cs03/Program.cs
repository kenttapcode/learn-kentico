bool published = false;
if (published)
{
    Console.WriteLine("Published");
}
else
{
    Console.WriteLine("Draft");
}
string[] titles = { "Razor", "Routing" };
foreach (string title in titles)
{
    Console.WriteLine(title);
}
