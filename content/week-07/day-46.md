---
{
  "id": "d46",
  "weekId": "w07",
  "day": 46,
  "kind": "lesson",
  "title": "Custom sections và bố cục",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d45"
  ],
  "outcomes": [
    "Dựng section hai zone, thử thứ tự đọc trên màn hình hẹp.",
    "Render Image and Text với ALT."
  ],
  "tags": [
    "Section",
    "Widget zone",
    "Image and Text"
  ],
  "sampleIds": [
    "demo-d46"
  ],
  "exerciseIds": [
    "ex46-zones",
    "ex46-alt"
  ],
  "quizId": "quiz46",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Developing Page Builder sections",
      "url": "https://docs.kentico.com/13/developing-websites/page-builder-development/developing-page-builder-sections",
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

Landing có phần kể chuyện bên cạnh FAQ và CTA. Khi hiển thị một cột, thứ tự nội dung vẫn cần hợp lý.

Ôn [ngày 45](#/lesson/d45). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Section quản lý cấu trúc vùng, widget cung cấp nội dung. Dùng zone primary/secondary với tên ổn định. CSS grid có thể chuyển từ hai cột xuống một cột; thứ tự DOM của zones vẫn là thứ tự đọc và Tab. Image and Text giữ heading, body và hình ảnh tùy chọn có alt. Khi đổi section type qua Kentico, kiểm vị trí các widget được chuyển theo quy tắc zones của platform.

## Liên hệ với React và TypeScript {#comparison}

CSS Grid trên React cũng có thể đổi vị trí thị giác mà không đổi thứ tự đọc. Đặt DOM theo flow nội dung rồi mới thêm bố cục.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d46"}

Đọc HTML của information và ảnh Image and Text. Thử viewport 320 rồi so thứ tự heading và tiết mục. Bật alternate trong fixture để so config khác. Trên sandbox, đặt section hai cột, di chuyển một widget, lưu rồi tải lại.

## Áp dụng vào Corporate Website {#application}

Section hai cột dùng lại được trên template Landing. PB-03 dành cho persistence và chuyển vị trí thật.

## Thực hành {#exercises}

Ghi một đường đọc theo DOM và một kết quả desktop/mobile. Dùng alt mô tả nội dung ảnh có ích trong ngữ cảnh.

Trong fixture đọc .builder-section tại m07/solution/Web/wwwroot/builder.css và data-zone tại Views/Landing/Index.cshtml. Với view Kentico, mở m07/kentico/Views/Shared/KxWidgets/TwoColumns.cshtml để tìm tên hai zone đăng ký.

::exercise{id="ex46-zones"}

::exercise{id="ex46-alt"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz46"}

## Debug và lỗi thường gặp {#debug}

Nếu ảnh tràn cột, kiểm max-width. Nếu Tab đi lệch thứ tự nhìn, bỏ CSS order đang đảo DOM. Khi widget nhảy vị trí sau thay section type, so tên và thứ tự zone rồi đối chiếu hướng dẫn Kentico.

## Tổng kết và nguồn {#summary}

Section sở hữu bố cục. Zone sở hữu vị trí. Thứ tự DOM làm nền cho keyboard và screen reader.

[Developing Page Builder sections](https://docs.kentico.com/13/developing-websites/page-builder-development/developing-page-builder-sections)
