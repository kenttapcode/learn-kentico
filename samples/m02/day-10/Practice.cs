// freeze
public static class Snapshot { public static int[] PublicIds(IEnumerable<Article> rows) => []; }
// end freeze

// page
public static class Pages { public static int[] Read(IQueryable<Article> rows,int page,int size) => []; }
// end page
