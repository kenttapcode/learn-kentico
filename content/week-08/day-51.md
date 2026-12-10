---
{
  "id": "d51",
  "weekId": "w08",
  "day": 51,
  "kind": "lesson",
  "title": "Triển khai feature thực tế",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d50"
  ],
  "outcomes": [
    "Truyền category qua config đến query public.",
    "Kiểm giá trị trống giữ danh sách mặc định."
  ],
  "tags": [
    "Feature",
    "Category",
    "Article Listing"
  ],
  "sampleIds": [
    "demo-d51"
  ],
  "exerciseIds": [
    "ex51-feature",
    "ex51-default"
  ],
  "quizId": "quiz51",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Working with pages in the API",
      "url": "https://docs.kentico.com/13/custom-development/working-with-pages-in-the-api",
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
      "lab-notes/KX13-P8.md",
      "m08/solution/Features/ReleaseFeatures.csproj",
      "m08/solution/Features/CategoryArticles.cs",
      "m08/solution/Site/ReleaseSite.csproj",
      "m08/solution/Site/Program.cs",
      "m08/solution/Bench/Bench.csproj",
      "m08/solution/Bench/Program.cs",
      "m08/starter/README.md",
      "m08/starter/ASSESSMENT.md",
      "m08/README.md",
      "m08/RUNBOOK.md",
      "m08/solution/Checks/ReleaseChecks.csproj",
      "m08/solution/Checks/FeatureTests.cs"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

User story yêu cầu widget giới hạn theo chuyên mục do editor chọn. Khi không chọn, visitor vẫn thấy danh sách gần đây.

Ôn [ngày 50](#/lesson/d50). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Category thuộc properties và phải đi cùng scope culture. Fixture M08 mô phỏng chỉnh property qua query/category; Bridge Core dùng DropDownComponent với code web/cms. CategoryArticles dùng ContentFeatures.ListAsync, kết hợp optional filter và limit đã clamp. Service trả DTO giữ API của partial. Category rỗng dùng query mặc định, category không có kết quả dùng empty state. Dữ liệu draft vẫn bị loại ở scope public.

## Liên hệ với React và TypeScript {#comparison}

Với React, chọn option truyền value vào cùng data loader. Nhãn UI và mã lưu có thể khác. Kiểm cả việc clear lựa chọn để tránh lệch hành vi baseline.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d51"}

Mở M08 Site. Chọn CMS, Web rồi Tất cả. Kiểm URL và data-id. So en-US để chứng minh category giống chưa đủ để dùng cùng snapshot. Bridge dùng WhereEquals khi có code; với sandbox save/reload category trong dialog.

## Áp dụng vào Corporate Website {#application}

Feature đi từ config tới service, view tái dùng. Điều này cho phép P8 có diff nhỏ và test đối chiếu M07.

## Thực hành {#exercises}

Ghi user story và ca acceptance cho trống, web, cms và culture không có bài. Cần PB-04 để xác minh thuộc tính lưu thật trong Kentico.

Mở m08/solution/Features/CategoryArticles.cs và theo settings.Category vào ListAsync. Kiểm lần lượt category trống, web và cms trước khi đổi culture sang en-US.

::exercise{id="ex51-feature"}

::exercise{id="ex51-default"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz51"}

## Debug và lỗi thường gặp {#debug}

Nếu chọn CMS nhưng thấy mọi bài, kiểm config.Category vào service. Nếu để trống lại hết bài, kiểm luồng bỏ filter. Nếu culture sai khi reload, kiểm route value và cache key.

## Tổng kết và nguồn {#summary}

Chọn category chỉ đổi tập kết quả. Hành vi mặc định, limit và published giữ đúng contract.

[Working with pages in the API](https://docs.kentico.com/13/custom-development/working-with-pages-in-the-api)
