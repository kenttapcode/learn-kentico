namespace Corporate;

public static class EditorCommands
{
    public static string Execute(ArticleStore store, string line)
    {
        string[] parts = line.Split(' ', 3, StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length == 0) return "COMMAND";
        string command = parts[0].ToLowerInvariant();
        if (command == "list")
        {
            var ids = new List<int>();
            foreach (var article in store.All) ids.Add(article.Id);
            ids.Sort();
            var lines = new List<string>();
            foreach (int sortedId in ids)
            {
                if (store.Find(sortedId) is Article article) lines.Add(Format(article));
            }
            return string.Join(Environment.NewLine, lines);
        }
        if (command is not ("add" or "edit" or "find")) return "COMMAND";
        if (parts.Length < 2 || !int.TryParse(parts[1], out int id) || id <= 0) return "ID";
        var existing = store.Find(id);
        if (command == "find") return existing is null ? "MISSING" : Format(existing);
        if (parts.Length < 3 || string.IsNullOrWhiteSpace(parts[2])) return "TITLE";
        if (command == "add") return store.Add(new Article(id, parts[2])) ? "ADDED" : "DUPLICATE";
        if (existing is null) return "MISSING";
        existing.Rename(parts[2]);
        return "UPDATED";
    }

    private static string Format(Article a) => $"{a.Id} | {a.Title}";
}
