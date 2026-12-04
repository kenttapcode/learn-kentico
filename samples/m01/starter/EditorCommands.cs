namespace Corporate;

public static class EditorCommands
{
    public static string Execute(ArticleStore store, string line)
    {
        // Ticket M01. Bổ sung add, edit, find, validation và thứ tự list theo ticket.
        if (line == "list") return string.Join(Environment.NewLine, store.All.Select(a => $"{a.Id} | {a.Title}"));
        return "COMMAND";
    }
}
