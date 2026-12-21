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
    "Kiểm tra thứ tự đọc của hai cột khi thu hẹp màn hình.",
    "Hiển thị ảnh có chữ mô tả và bỏ thẻ ảnh nếu thiếu đường dẫn."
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

## Hai cột sẽ xếp thế nào trên điện thoại? {#theory}

Trước khi thu nhỏ cửa sổ, đọc thứ tự hai vùng trong HTML. Vùng `primary` đứng trước `secondary`. Khi không đủ chỗ cho hai cột, hãy kiểm tra nội dung nào xuất hiện trước. Sau đó thử chuyển cả phần thông tin lên trên Hero và phân biệt thay đổi thứ tự các phần với thay đổi số cột.

Khối bố cục quyết định có những vị trí nào. Widget quyết định mỗi vị trí hiển thị nội dung gì. Khi không đủ chỗ cho hai cột, CSS Grid của mẫu xếp cột sau xuống dưới. Các phần tử trong HTML vẫn theo thứ tự cũ. Hãy thử đọc bằng bàn phím và quan sát vị trí nhận phím Tab.

Trong khối Image and Text, tiêu đề và đoạn chữ vẫn có ích ngay cả khi thiếu ảnh. Khi có ảnh, `alt` cần diễn tả thông tin mà hình bổ sung. Khi đổi loại khối trên CMS, hãy kiểm tra lại widget đã nằm đúng vị trí sau khi lưu.

## Liên hệ với React và TypeScript {#comparison}

CSS Grid trên React cũng có thể đổi vị trí thị giác mà không đổi thứ tự đọc. Đặt DOM theo flow nội dung rồi mới thêm bố cục.

## Chạy và lần theo ví dụ {#examples}

Để xem trang mẫu, chạy `dotnet run --project m07/solution/Site -- --urls http://127.0.0.1:5168` trong `d46`. Mở `http://127.0.0.1:5168/vi-VN/landing`.

::sample{id="demo-d46"}

Trong khối `information`, tìm ảnh bên cạnh phần chữ và đọc thuộc tính `alt`. Thử thu hẹp cửa sổ rồi quan sát thứ tự các tiêu đề. Nếu có sandbox, thử di chuyển một widget trên trang thử nghiệm, lưu và tải lại để xem vị trí có được giữ lại.

## Áp dụng vào Corporate Website {#application}

Section hai cột dùng lại được trên template Landing. PB-03 dành cho persistence và chuyển vị trí thật.

## Thực hành {#exercises}

Mở `/vi-VN/landing` ở cửa sổ rộng. Trong **Elements**, tìm `data-section="hero"` và ghi thứ tự hai vùng `lead`, `aside`. Bật chế độ mô phỏng thiết bị, đặt chiều rộng 320 px. Hai cột chuyển thành hai hàng. Đối chiếu thứ tự đọc với lúc màn hình rộng.

Mở `/vi-VN/landing?alternate=true`. Lần này chính thứ tự các khối thay đổi, `information` đứng trước `hero`. So `LandingPlans.cs` với `.builder-section` trong `m07/solution/Web/wwwroot/builder.css` để phân biệt thay đổi do dữ liệu và do CSS.

Trong `m07/kentico/Views/Shared/KxWidgets/TwoColumns.cshtml`, hai vị trí có tên riêng là `primary` và `secondary`. Đây là ví dụ tích hợp vào CMS.

::exercise{id="ex46-zones"}

::exercise{id="ex46-alt"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz46"}

## Debug và lỗi thường gặp {#debug}

Nếu ảnh tràn cột, kiểm max-width. Nếu Tab đi lệch thứ tự nhìn, bỏ CSS order đang đảo DOM. Khi widget nhảy vị trí sau thay section type, so tên và thứ tự zone rồi đối chiếu hướng dẫn Kentico.

## Tổng kết và nguồn {#summary}

Section sở hữu bố cục. Zone sở hữu vị trí. Thứ tự DOM làm nền cho keyboard và screen reader.

[Developing Page Builder sections](https://docs.kentico.com/13/developing-websites/page-builder-development/developing-page-builder-sections)
