using Corporate.Domain;
using Corporate.Services;
using Microsoft.Extensions.DependencyInjection;
// order
public static class StableOrder { public static int[] SortIds(IEnumerable<Article> rows) => []; }
// end order

// boundary
public static class ListingText { public static string Format(IEnumerable<int> ids) => ""; }
// end boundary
