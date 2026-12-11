---
{
  "id": "d48",
  "weekId": "w07",
  "day": 48,
  "kind": "lesson",
  "title": "Form Builder và custom form component",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d47"
  ],
  "outcomes": [
    "Theo binding, validation và một submission hợp lệ.",
    "Giữ dữ liệu thử tách khỏi Xperience runtime."
  ],
  "tags": [
    "Form Builder",
    "Submission",
    "Validation"
  ],
  "sampleIds": [
    "demo-d48"
  ],
  "exerciseIds": [
    "ex48-invalid",
    "ex48-receipt"
  ],
  "quizId": "quiz48",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Developing form components",
      "url": "https://docs.kentico.com/13/developing-websites/form-builder-development/developing-form-components",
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

Visitor cần gửi email giả, chọn chủ đề và viết nội dung thử. Một lần gửi sai phải báo lỗi. Lần hợp lệ tạo một receipt.

Ôn [ngày 47](#/lesson/d47). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Form Builder quản lý định nghĩa form và lưu submission trong Xperience. FormComponent có properties, [BindableProperty], GetValue, SetValue và một view. TopicComponent giới hạn các giá trị hợp lệ. Fixture thay bằng MVC form cùng danh sách chủ đề, antiforgery, ModelState và Inbox trong RAM. POST hợp lệ lưu một record rồi redirect sang GET receipt. Refresh đọc receipt và không gửi lại POST.

## Liên hệ với React và TypeScript {#comparison}

React form nhận local state, nhưng server vẫn kiểm email, topic và nội dung. PRG giúp browser không lặp thao tác khi tải lại trang sau submit.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d48"}

Nhập email sai và topic rỗng, kiểm lỗi. Sau đó thử `learner@example.test`, General và lời nhắn giả. Bật Preserve log, xem POST 302 và GET receipt. Reload. Sandbox tạo form Contact với trường Required, thêm Corporate.Topic và Form widget, rồi đối chiếu submission trong administration.

## Áp dụng vào Corporate Website {#application}

M07 bàn giao validation và luồng submission. PB-01 và FB-01 là điều kiện editor có Form Builder và quyền kiểm record.

## Thực hành {#exercises}

Dùng dữ liệu giả và kiểm ca trống, email sai, topic lạ và hợp lệ. Nếu cần, dùng test harness để đảm bảo POST vượt qua token hợp lệ trước khi vào validation.

Từ /vi-VN/landing, gửi Contact Form bằng dữ liệu lab. Ghi URL và số phiếu khi dữ liệu hợp lệ; khi sai, ghi trường có lỗi. Kiểm refresh chỉ tải lại trang phiếu.

::exercise{id="ex48-invalid"}

::exercise{id="ex48-receipt"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz48"}

## Debug và lỗi thường gặp {#debug}

Nếu POST trả 400 tức thì, kiểm token và cookie cùng phiên. Nếu có lỗi mà vẫn lưu, xem nhánh ModelState và thứ tự gọi inbox.Add. Nếu form Xperience chưa hiện trong builder, kiểm register và field settings.

## Tổng kết và nguồn {#summary}

Binding lấy input, validation quyết định lưu, PRG giữ refresh ở GET. Fixture inbox không xác nhận Form Builder Xperience đã lưu.

[Developing form components](https://docs.kentico.com/13/developing-websites/form-builder-development/developing-form-components)
