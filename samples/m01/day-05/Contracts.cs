public sealed record Article(int Id, string Title);
public interface IFormatter { string Format(Article article); }
public abstract class FormatterBase : IFormatter
{
    public abstract string Format(Article article);
}
public sealed class TitleFormatter : FormatterBase
{
    public override string Format(Article article) => article.Title;
}
