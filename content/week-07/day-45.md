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
    "Đổi thứ tự câu hỏi mà vẫn giữ đúng câu trả lời.",
    "Kiểm tra khi nào nút Liên hệ có đường dẫn và khi nào phải ẩn."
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

## Sắp xếp ô nhập và kiểm tra đích của nút {#theory}

Đọc hai lớp trong ví dụ theo nhu cầu của người biên tập. `FaqProperties` đặt từng câu hỏi bên cạnh câu trả lời qua số thứ tự `Order`. `CtaProperties` tách chữ trên nút (`Label`) khỏi địa chỉ cần mở (`Target`). Hãy đoán nên hiển thị gì nếu nút đã có chữ nhưng chưa có địa chỉ.

Trong biểu mẫu cấu hình của CMS, `EditingComponent` cho biết dùng công cụ nào để nhập thuộc tính. Ô văn bản trả lại chữ đã gõ. Bộ chọn (**selector**) có thể trả về mã của trang hay tệp. Khi đó cần tìm lại đối tượng để lấy URL, đồng thời xử lý trường hợp nó đã bị xóa hoặc không còn được phép đọc.

Mẫu này dùng đường dẫn cục bộ nhập dưới dạng chữ. Nếu không có đích phù hợp thì `_Cta.cshtml` bỏ qua liên kết. Với câu hỏi thường gặp (FAQ), mỗi phần tử chứa cả câu hỏi lẫn câu trả lời, nên bạn có thể đổi thứ tự mà vẫn giữ đúng từng cặp.

## Liên hệ với React và TypeScript {#comparison}

Props của UI có thể chứa stable ID hoặc URL. Với selector, giữ giá trị theo contract và resolve tập trung, giống dùng khóa từ dropdown để đọc record sau đó.

## Chạy và lần theo ví dụ {#examples}

Để xem trang mẫu, chạy `dotnet run --project m07/solution/Site -- --urls http://127.0.0.1:5168` trong `d45`. Mở `http://127.0.0.1:5168/vi-VN/landing`. Dùng terminal khác nếu muốn chạy lệnh build phần tích hợp Kentico.

::sample{id="demo-d45"}

Mở FAQ và đối chiếu thứ tự 1,2. Cuộn tới CTA, kiểm chỉ link Liên hệ có href. Thử Target null và //example.invalid trong bản sao fixture. Với sandbox, thay text path bằng selector phù hợp khi có sẵn, ghi kiểu dữ liệu lưu, chọn/lưu/reload và thử item đã bị xóa.

## Áp dụng vào Corporate Website {#application}

Mẫu FAQ/CTA nối vào section actions. Widget không nên biến property lỗi thành link hiển thị được nhưng dẫn sai.

## Thực hành {#exercises}

Trong `m07/solution/Builder/LandingPlans.cs`, tìm `new Faq("faq-a", ...)`. Trong danh sách `Items`, đổi vị trí **cả cặp câu hỏi và câu trả lời** của câu 1 và 2. Khởi động lại web, mở `/vi-VN/landing` và bấm từng câu để kiểm tra phần trả lời. `_Faq.cshtml` duyệt theo thứ tự bạn vừa đặt.

Ở cùng vùng `actions`, tìm `cta-contact` và `cta-empty`. Một nút kêu gọi hành động (CTA) cần có đích đến. Trong **Elements**, kiểm tra phần tử nào chứa liên kết `a`. Nhấn “Liên hệ” và xem trang có cuộn đến phần tử `id="contact"` hay không. So `WidgetRules.LocalTarget` với điều kiện trong `_Cta.cshtml`.

::exercise{id="ex45-faq-order"}

::exercise{id="ex45-cta-target"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz45"}

## Debug và lỗi thường gặp {#debug}

Nếu FAQ sai thứ tự, đối chiếu `Items` với vòng lặp trong `_Faq.cshtml`. Nếu nút xuất hiện dù thiếu đích đến, kiểm tra điều kiện `LocalTarget` trong `_Cta.cshtml`. Khi dùng trình chọn của CMS, hãy mở lại thuộc tính sau khi lưu để kiểm tra mục đã chọn.

## Tổng kết và nguồn {#summary}

Giữ thứ tự explicit. Phân biệt giá trị selector và URL đã resolve. CTA không render link ở trạng thái chưa có đích hợp lệ.

[Defining widget properties](https://docs.kentico.com/13/developing-websites/page-builder-development/developing-widgets/defining-widget-properties)
