using Corporate.KenticoBuilder;
using Kentico.Forms.Web.Mvc;
using Kentico.PageBuilder.Web.Mvc;
using Kentico.PageBuilder.Web.Mvc.PageTemplates;

[assembly: RegisterWidget("Corporate.Hero", "Hero Banner", typeof(HeroProperties), "~/Views/Shared/KxWidgets/Hero.cshtml")]
[assembly: RegisterWidget("Corporate.Faq", "FAQ", typeof(FaqProperties), "~/Views/Shared/KxWidgets/Faq.cshtml")]
[assembly: RegisterWidget("Corporate.ImageText", "Image and Text", typeof(ImageTextProperties), "~/Views/Shared/KxWidgets/ImageText.cshtml")]
[assembly: RegisterWidget("Corporate.Cta", "CTA", typeof(CtaProperties), "~/Views/Shared/KxWidgets/Cta.cshtml")]
[assembly: RegisterWidget("Corporate.Articles", typeof(ArticlesWidget), "Article Listing", typeof(ArticlesProperties))]
[assembly: RegisterSection("Corporate.TwoColumns", "Two columns", customViewName: "~/Views/Shared/KxWidgets/TwoColumns.cshtml")]
[assembly: RegisterPageTemplate("Corporate.Landing", "Corporate landing", typeof(TemplateProperties), "~/Views/Shared/KxWidgets/LandingTemplate.cshtml")]
[assembly: RegisterPageTemplate("Corporate.Content", "Corporate content", typeof(TemplateProperties), "~/Views/Shared/KxWidgets/ContentTemplate.cshtml")]
[assembly: RegisterFormComponent("Corporate.Topic", typeof(TopicComponent), "Contact topic")]
