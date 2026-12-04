using Corporate.Domain;
namespace Corporate.Services;
public sealed class LegacyOrder
{
    [Obsolete("Thiếu khóa phụ khi hòa Rank.")]
    public IEnumerable<Article> RankOnly(IEnumerable<Article> rows) => rows.OrderByDescending(a => a.Rank);
}
