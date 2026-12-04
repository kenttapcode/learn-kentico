using Corporate.Builder;
using CMS.DataEngine;
using Kentico.Forms.Web.Mvc;

namespace Corporate.KenticoBuilder;

public sealed class TopicProperties : FormComponentProperties<string>
{
    public TopicProperties() : base(FieldDataType.Text, size: 20) { }

    [DefaultValueEditingComponent(TextInputComponent.IDENTIFIER)]
    public override string DefaultValue { get; set; } = "";
}

public sealed class TopicComponent : FormComponent<TopicProperties, string>
{
    #region topic-component
    [BindableProperty]
    public string Selected { get; set; } = "";

    public override string GetValue() => ContactTopics.Options.Contains(Selected) ? Selected : "";
    public override void SetValue(string value) => Selected = value ?? "";
    #endregion
}
