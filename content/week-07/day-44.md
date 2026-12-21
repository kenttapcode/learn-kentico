---
{
  "id": "d44",
  "weekId": "w07",
  "day": 44,
  "kind": "lesson",
  "title": "Custom widget qua Hero Banner",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d43"
  ],
  "outcomes": [
    "Theo dõi tiêu đề và ảnh từ cấu hình Hero đến giao diện.",
    "Sửa một trong hai Hero mà vẫn giữ nguyên nội dung của Hero còn lại."
  ],
  "tags": [
    "Hero Banner",
    "Widget",
    "Properties"
  ],
  "sampleIds": [
    "demo-d44"
  ],
  "exerciseIds": [
    "ex44-independent",
    "ex44-image"
  ],
  "quizId": "quiz44",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Developing widgets",
      "url": "https://docs.kentico.com/13/developing-websites/page-builder-development/developing-widgets",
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

Editor muốn một Hero cho trang công ty và một Hero khác cho mục lab. Cả hai dùng chung view và form properties riêng.

Ôn [ngày 43](#/lesson/d43). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Hai khối Hero có dùng chung dữ liệu? {#theory}

Trang mẫu có hai khối giới thiệu lớn (Hero). Một khối hiện “Corporate Website”, khối kia hiện “Corporate Lab”. Chúng có chung tên trường `Title`, nhưng mỗi khối lưu giá trị riêng. Nếu đổi tên khối đầu mà cả hai cùng đổi, hãy kiểm tra nơi truyền cấu hình vào từng khối.

Bạn có thể đặt cùng một loại biểu ngữ ở hai vị trí. **Loại** quy định biểu ngữ có tiêu đề, ảnh và mô tả. Mỗi **lần đặt cụ thể** (instance) giữ một bộ giá trị riêng. Vì vậy `hero-a` và `hero-b` dùng cùng cách trình bày nhưng không cần có cùng tiêu đề.

Trong mẫu, `Hero` giữ giá trị và `_Hero.cshtml` đọc chúng. Trong mã tích hợp, tìm `RegisterWidget` để biết loại nào được đăng ký, `IWidgetProperties` để biết các thuộc tính có thể nhập và `ComponentViewModel` để xem dữ liệu đến giao diện bằng cách nào.

## Liên hệ với React và TypeScript {#comparison}

Tương tự hai lần gọi component React cùng loại với props khác nhau. Khi để config vào biến static của class, hai instance có thể vô tình dùng cùng một trạng thái.

## Chạy và lần theo ví dụ {#examples}

Để xem trang mẫu, chạy `dotnet run --project m07/solution/Site -- --urls http://127.0.0.1:5168` trong `d44`. Mở `http://127.0.0.1:5168/vi-VN/landing`. Dùng terminal khác nếu muốn chạy lệnh build phần tích hợp Kentico.

::sample{id="demo-d44"}

Mở Landing rồi xem data-widget hero-a và hero-b. Đổi title một instance trong LandingPlans trên bản sao, chạy lại và đối chiếu. Với sandbox thêm hai Hero từ editor, dùng dialog để lưu title riêng và thử image rỗng.

## Áp dụng vào Corporate Website {#application}

Hero là mẫu chung để viết FAQ, CTA, Image and Text và Article Listing. Đảm bảo giữ ID của widget type ổn định khi đổi label hiển thị.

## Thực hành {#exercises}

1. Trong `m07/solution/Builder/LandingPlans.cs`, tìm hai chỗ gọi `new Hero(...)`. Các giá trị theo thứ tự là mã, tiêu đề, đường dẫn ảnh và chữ mô tả ảnh. Cả hai dùng chung tệp `m07/solution/Web/Views/Landing/_Hero.cshtml`.
2. Dừng web bằng `Ctrl+C`. Chỉ thay chuỗi `"Corporate Website"` của `hero-a` bằng `"Trang chính"`. Giữ nguyên mã `hero-a`. Lưu, chạy lại lệnh ở ví dụ rồi tải lại `/vi-VN/landing`.
3. Tìm `data-widget="hero-a"` và `data-widget="hero-b"`. Nếu cả hai cùng đổi tên, hãy xem bạn có gõ tên cố định trong `_Hero.cshtml` không. Kiểm tra thêm bên nào có thẻ `img`.

::exercise{id="ex44-independent"}

::exercise{id="ex44-image"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz44"}

## Debug và lỗi thường gặp {#debug}

Nếu hai Hero cùng title, kiểm view có đọc đúng model hay dùng biến static. Nếu img src rỗng, kiểm điều kiện branch. Widget không có trong toolbox thì kiểm đăng ký assembly và vùng allowed widgets.

## Tổng kết và nguồn {#summary}

Type quyết định cấu trúc. Instance cung cấp giá trị. View render ảnh có điều kiện và dùng ALT từ model.

[Developing widgets](https://docs.kentico.com/13/developing-websites/page-builder-development/developing-widgets)
