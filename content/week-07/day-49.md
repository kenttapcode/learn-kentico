---
{
  "id": "d49",
  "weekId": "w07",
  "day": 49,
  "kind": "review",
  "title": "Ôn Page Builder",
  "minutes": 90,
  "level": "intermediate",
  "prereqIds": [
    "d48"
  ],
  "outcomes": [
    "Đối chiếu hai vai trò editor/visitor cho năm widget.",
    "Ghi bằng chứng fixture và ca sandbox cần chạy."
  ],
  "tags": [
    "Ôn tuần",
    "M07",
    "Page Builder"
  ],
  "sampleIds": [],
  "exerciseIds": [],
  "quizId": "quiz49",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Xperience Tag Helpers",
      "url": "https://docs.kentico.com/13/developing-websites/developing-xperience-applications-using-asp-net-core/reference-xperience-tag-helpers",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples",
    "files": [
      "m02/solution/Domain/Article.cs",
      "m02/solution/Domain/ArticleStore.cs",
      "m02/solution/Domain/Domain.csproj",
      "m02/solution/Services/ArticleService.cs",
      "m02/solution/Services/IArticleRepository.cs",
      "m02/solution/Services/Services.csproj",
      "m05/solution/Content/Content.csproj",
      "m05/kentico/KenticoBridge.csproj",
      "m05/solution/Content/Models.cs",
      "m05/solution/Content/FixtureSource.cs",
      "m05/solution/Content/FixtureArticleRepository.cs",
      "m05/kentico/KenticoArticleRepository.cs",
      "m05/solution/Trace/Trace.csproj",
      "m05/solution/Trace/Program.cs",
      "m05/solution/Content/PageTypes.cs",
      "m05/starter/README.md",
      "m05/README.md",
      "m05/kentico/KenticoContentExamples.cs",
      "lab-notes/KX13.md",
      "m06/solution/Core/ContentFeatures.csproj",
      "m06/solution/Core/PublicationCache.cs",
      "m06/solution/Core/ContentFeatures.cs",
      "m06/solution/Web/CorporateContent.csproj",
      "m06/solution/Web/Program.cs",
      "m06/solution/Web/Models.cs",
      "m06/solution/Web/Controllers/ContentController.cs",
      "m06/solution/Web/Views/_ViewImports.cshtml",
      "m06/solution/Web/Views/_ViewStart.cshtml",
      "m06/solution/Web/Views/Shared/_Layout.cshtml",
      "m06/solution/Web/Views/Content/Home.cshtml",
      "m06/solution/Web/Views/Content/About.cshtml",
      "m06/solution/Web/Views/Content/Index.cshtml",
      "m06/solution/Web/Views/Content/Detail.cshtml",
      "m06/starter/README.md",
      "m06/README.md",
      "m06/solution/Checks/Checks.csproj",
      "m06/solution/Checks/ContentTests.cs",
      "m06/solution/Web/Views/Content/Info.cshtml",
      "m07/solution/Builder/Builder.csproj",
      "m07/solution/Builder/LandingPlans.cs",
      "m07/solution/Builder/LandingArticles.cs",
      "m07/solution/Builder/Contact.cs",
      "m07/solution/Web/BuilderWeb.csproj",
      "m07/solution/Web/BuilderRegistration.cs",
      "m07/solution/Web/LandingController.cs",
      "m07/solution/Site/BuilderSite.csproj",
      "m07/solution/Site/Program.cs",
      "m07/solution/Web/Views/_ViewImports.cshtml",
      "m07/solution/Web/Views/Landing/Index.cshtml",
      "m07/solution/Web/Views/Landing/_Hero.cshtml",
      "m07/solution/Web/Views/Landing/_Faq.cshtml",
      "m07/solution/Web/Views/Landing/_Cta.cshtml",
      "m07/solution/Web/Views/Landing/_ImageText.cshtml",
      "m07/solution/Web/Views/Landing/_Articles.cshtml",
      "m07/solution/Web/Views/Landing/Receipt.cshtml",
      "m07/solution/Web/wwwroot/builder.css",
      "m07/solution/Web/wwwroot/media/layout.png",
      "m07/kentico/BuilderBridge.csproj",
      "m07/kentico/ComponentRegistration.cs",
      "m07/kentico/Properties.cs",
      "m07/kentico/ArticlesWidget.cs",
      "m07/kentico/TopicComponent.cs",
      "m07/kentico/Views/_ViewImports.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/Hero.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/Faq.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/Cta.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/ImageText.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/Articles.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/TwoColumns.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/LandingTemplate.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/ContentTemplate.cshtml",
      "m07/kentico/Views/Shared/FormComponents/_Corporate_Topic.cshtml",
      "m07/starter/README.md",
      "m07/README.md",
      "lab-notes/KX13-P8.md"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Ráp landing gồm hai Hero, FAQ, CTA, Image and Text, Article Listing cùng Contact Form. Giữ cấu hình gốc rồi đổi một vùng ở bản làm việc.

Ôn [ngày 48](#/lesson/d48). Dành 10 phút tái hiện, 40 phút sửa và kiểm, 15 phút ghi bằng chứng, 15 phút quiz và 10 phút đối chiếu reference.

## Cơ chế cần nắm {#theory}

Một view hay template mô tả cấu trúc. Các cấp area/section/zone xác định vị trí. Widget giữ properties, service chuẩn bị dữ liệu. Phân biệt thứ tự cấu hình fixture với thao tác editor lưu lại.

## Chạy và lần theo ví dụ {#examples}

Mở Landing, Content và alternate. Kiểm HTML thật, ảnh tải được và ALT, CTA không đích, bài public và một submission giả. Nếu dùng sandbox, tách bằng chứng dialog/drag-drop/template từ kết quả visitor.

## Áp dụng vào Corporate Website {#application}

Bàn giao M07 cho M08 để tiếp nhận ticket category và hồi quy related.

## Thực hành {#exercises}

Trong bản sao LandingPlans, đổi thứ tự FAQ và CTA ở zone actions. Dự đoán thứ tự DOM trên Landing và các section trên Content, rồi mới mở hai URL để kiểm.

Nộp cây, ma trận widget/fixture/sandbox và kết quả form. Chạy quiz tuần sau khi tự so template và section.

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz49"}

## Debug và lỗi thường gặp {#debug}

Nếu thiếu widget, bắt đầu ở template và area rồi lần tới widget instance. Nếu data khác, xác minh scope. Nếu sửa editor không lưu, kiểm quyền và context theo KX13-P8.

## Tổng kết và nguồn {#summary}

Reference M07 có source fixture và Bridge đã build. Ca editor và Form Builder thật được theo dõi ở PB-01..04, FB-01.

[Xperience Tag Helpers](https://docs.kentico.com/13/developing-websites/developing-xperience-applications-using-asp-net-core/reference-xperience-tag-helpers)
