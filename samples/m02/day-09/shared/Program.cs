var articles = SampleData.Seed();
if (args is ["check-ids"] or ["check-cards"])
    return Checks.Run(args[0]);

if (args is ["listing"])
{
    Console.WriteLine(string.Join(", ", Listing.PublishedIds(articles)));
    foreach (var card in Listing.Cards(articles))
        Console.WriteLine($"{card.Id} | {card.Title}");
    return 0;
}

#region public-titles
var titles = articles
    .Where(article => article.Published)
    .Select(article => article.Title);

Console.WriteLine(string.Join(", ", titles));
#endregion
return 0;
