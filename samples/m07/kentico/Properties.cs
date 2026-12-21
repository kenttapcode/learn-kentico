using Kentico.Forms.Web.Mvc;
using Kentico.PageBuilder.Web.Mvc;
using Kentico.PageBuilder.Web.Mvc.PageTemplates;

namespace Corporate.KenticoBuilder;

public sealed class HeroProperties : IWidgetProperties
{
    #region hero-properties
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Title", Order = 0)]
    public string Title { get; set; } = "";
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Optional local image path", Order = 1)]
    public string Image { get; set; } = "";
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Image alternative text", Order = 2)]
    public string Alt { get; set; } = "";
    #endregion
}

#region faq-and-cta
public sealed class FaqProperties : IWidgetProperties
{
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Question 1", Order = 0)]
    public string QuestionOne { get; set; } = "";
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Answer 1", Order = 1)]
    public string AnswerOne { get; set; } = "";
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Question 2", Order = 2)]
    public string QuestionTwo { get; set; } = "";
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Answer 2", Order = 3)]
    public string AnswerTwo { get; set; } = "";
}

public sealed class CtaProperties : IWidgetProperties
{
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Label", Order = 0)]
    public string Label { get; set; } = "";
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Local URL", Order = 1)]
    public string Target { get; set; } = "";
}

#endregion

public sealed class ImageTextProperties : IWidgetProperties
{
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Heading", Order = 0)]
    public string Heading { get; set; } = "";
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Text", Order = 1)]
    public string Text { get; set; } = "";
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Local image path", Order = 2)]
    public string Image { get; set; } = "";
    [EditingComponent(TextInputComponent.IDENTIFIER, Label = "Image alternative text", Order = 3)]
    public string Alt { get; set; } = "";
}

public sealed class ArticlesProperties : IWidgetProperties
{
    [EditingComponent(IntInputComponent.IDENTIFIER, Label = "Number of items", Order = 0)]
    public int Limit { get; set; } = 2;
    [EditingComponent(DropDownComponent.IDENTIFIER, Label = "Category", Order = 1)]
    [EditingComponentProperty(nameof(DropDownProperties.DataSource), ";All\nweb;Web\ncms;CMS")]
    public string Category { get; set; } = "";
}

public sealed class TemplateProperties : IPageTemplateProperties { }
