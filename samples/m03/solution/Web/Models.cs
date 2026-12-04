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
    [Required(ErrorMessage = "Hãy nhập tiêu đề.")]
    [StringLength(120, ErrorMessage = "Tiêu đề dài tối đa 120 ký tự.")]
    public string? Title { get; set; }
}
