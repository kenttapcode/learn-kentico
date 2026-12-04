// policy
public static class Policy { public static Func<Article,bool> Visible(bool includeDraft) => a => false; }
// end policy

// keep
public static class Filters { public static List<int> Keep(this IEnumerable<Article> rows,Func<Article,bool> test) => []; }
// end keep
