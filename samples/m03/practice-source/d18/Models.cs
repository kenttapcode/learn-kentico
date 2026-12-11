using System.ComponentModel.DataAnnotations;
using Corporate;

namespace CorporateMvc;

// Khai báo ListingInput ở đây.

public sealed record ListingViewModel(string Query, int Page, IReadOnlyList<ArticleCard> Cards);
public sealed record ArticleViewModel(int Id, string Title);

public sealed class EditTitle
{
    [Required(ErrorMessage = "Hãy nhập tiêu đề.")]
    [StringLength(120, ErrorMessage = "Tiêu đề dài tối đa 120 ký tự.")]
    public string? Title { get; set; }
}
