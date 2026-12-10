---
{
  "id": "d45",
  "weekId": "w07",
  "day": 45,
  "kind": "lesson",
  "title": "Widget properties, dialog và selectors",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d44"
  ],
  "outcomes": [
    "Giữ thứ tự cặp FAQ.",
    "Kiểm CTA bỏ link khi đích vắng, phân biệt input text với selector."
  ],
  "tags": [
    "FAQ",
    "CTA",
    "Selector"
  ],
  "sampleIds": [
    "demo-d45"
  ],
  "exerciseIds": [
    "ex45-faq-order",
    "ex45-cta-target"
  ],
  "quizId": "quiz45",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Defining widget properties",
      "url": "https://docs.kentico.com/13/developing-websites/page-builder-development/developing-widgets/defining-widget-properties",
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

FAQ cần hiện câu hỏi theo thứ tự editor chọn. CTA có thể được cấu hình label trước khi chọn đích.

Ôn [ngày 44](#/lesson/d44). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

EditingComponent cấu hình control editor. Text input nhận chuỗi; selector thường trả tham chiếu cần resolve sang entity hoặc URL. Cần định nghĩa dữ liệu đã lưu khi item bị ẩn/xóa hoặc thiếu quyền. Bridge dùng local path text cho CTA và ảnh, còn flow dùng selector thật có checklist riêng. FAQ giữ list cặp hỏi đáp theo thứ tự. CTA chỉ sinh link khi URL thuộc policy local và label phù hợp.

## Liên hệ với React và TypeScript {#comparison}

Props của UI có thể chứa stable ID hoặc URL. Với selector, giữ giá trị theo contract và resolve tập trung, giống dùng khóa từ dropdown để đọc record sau đó.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d45"}

Mở FAQ và đối chiếu thứ tự 1,2. Cuộn tới CTA, kiểm chỉ link Liên hệ có href. Thử Target null và //example.invalid trong bản sao fixture. Với sandbox, thay text path bằng selector phù hợp khi có sẵn, ghi kiểu dữ liệu lưu, chọn/lưu/reload và thử item đã bị xóa.

## Áp dụng vào Corporate Website {#application}

Mẫu FAQ/CTA nối vào section actions. Widget không nên biến property lỗi thành link hiển thị được nhưng dẫn sai.

## Thực hành {#exercises}

Ghi mỗi property gồm type, control, default, cách resolve và điều kiện bỏ qua. Ca dialog/selector là PB-02.

Mở LandingPlans.cs để đổi thứ tự hai câu FAQ. Theo widget qua _Faq.cshtml rồi _Cta.cshtml. Tại /vi-VN/landing, kiểm nội dung theo thứ tự DOM và kiểm href ở CTA có đích.

::exercise{id="ex45-faq-order"}

::exercise{id="ex45-cta-target"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz45"}

## Debug và lỗi thường gặp {#debug}

Nếu FAQ đổi thứ tự, so input với thứ tự for-each. Nếu CTA mở domain ngoài ngoài dự kiến, kiểm LocalTarget và validate khi lưu. Nếu selector null sau reload, xem kiểu collection hoặc tham chiếu đang dùng.

## Tổng kết và nguồn {#summary}

Giữ thứ tự explicit. Phân biệt giá trị selector và URL đã resolve. CTA không render link ở trạng thái chưa có đích hợp lệ.

[Defining widget properties](https://docs.kentico.com/13/developing-websites/page-builder-development/developing-widgets/defining-widget-properties)
