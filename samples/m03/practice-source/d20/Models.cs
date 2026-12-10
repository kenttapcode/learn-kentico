using System.ComponentModel.DataAnnotations;
using Corporate;

namespace CorporateMvc;

public sealed class ListingInput
{
    [StringLength(120)]
    public string? Q { get; set; }

    [Range(1, 100)]
    public int Page { get; set; } = 1;
}

public sealed record ListingViewModel(string Query, int Page, IReadOnlyList<ArticleCard> Cards);
public sealed record ArticleViewModel(int Id, string Title);

public sealed class EditTitle
{
    public string? Title { get; set; }
}
