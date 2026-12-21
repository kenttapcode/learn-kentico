---
{
  "id": "d47",
  "weekId": "w07",
  "day": 47,
  "kind": "lesson",
  "title": "Page Templates và Article Listing Widget",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d46"
  ],
  "outcomes": [
    "Phân biệt bố cục toàn trang với dữ liệu của danh sách bài.",
    "Thử ba giới hạn số bài và kiểm tra bản nháp không xuất hiện."
  ],
  "tags": [
    "Page Templates",
    "Article Listing",
    "Public content"
  ],
  "sampleIds": [
    "demo-d47"
  ],
  "exerciseIds": [
    "ex47-templates",
    "ex47-limit"
  ],
  "quizId": "quiz47",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Developing page templates",
      "url": "https://docs.kentico.com/13/developing-websites/page-builder-development/developing-page-templates",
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

Editor chọn Landing hoặc Content. Cả hai có Article Listing, nhưng mỗi template sắp xếp bố cục khác nhau.

Ôn [ngày 46](#/lesson/d46). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Đổi bố cục, giữ quy tắc chọn bài {#theory}

Mở hai trang Landing và Content. Tìm khối danh sách bài trên từng trang rồi ghi lại các mã trong `data-id`. Cùng ngôn ngữ và giới hạn hai bài, cả hai cần trả 7 và 1. Nếu vị trí khác nhau, xem mẫu trang. Nếu mã bài khác nhau, xem dữ liệu mà hàm `LoadAsync` nhận được.

Hai trang có thể dùng chung danh sách bài dù bố cục khác nhau. Mẫu trang (**page template**) chọn những khối có mặt trên toàn trang. Còn thành phần Article Listing tự có một thuộc tính `Limit` cho biết muốn lấy bao nhiêu bài.

Trong bài này, `RecentArticles` gọi lại `ArticleService` từ tuần 2 để lấy các bài đã đăng rồi ghép mã với đường dẫn. Mẫu trang CMS được đăng ký bằng `RegisterPageTemplate`. Ở ngày 51 bạn sẽ thêm bộ lọc chuyên mục vào cách chọn bài.

## Liên hệ với React và TypeScript {#comparison}

Template giống page-level layout trong React. Widget tự lấy projection nhỏ rồi đưa vào view. Layout không nên chép lại điều kiện lọc bài.

## Chạy và lần theo ví dụ {#examples}

Để xem trang mẫu, chạy `dotnet run --project m07/solution/Site -- --urls http://127.0.0.1:5168` trong `d47`. Mở `http://127.0.0.1:5168/vi-VN/landing`.

::sample{id="demo-d47"}

Mở Landing và Content. Đếm các data-id trong Article Listing. Đổi limit trong bản sao code thành 1 và thử lại. Sandbox chọn template trên page type phù hợp, đặt widget và test công khai bằng visitor.

## Áp dụng vào Corporate Website {#application}

Giữ filter ở service. Contact Form tiếp tục nằm cuối landing fixture, còn sandbox thêm Form widget ở zone phù hợp.

## Thực hành {#exercises}

Mở `/vi-VN/landing` rồi `/vi-VN/content`. Đếm thẻ có `data-section` bên trong `data-area="corporate-main"`. Sau đó tìm `data-widget="latest"` và đếm các dòng có `data-id` bên trong nó. Bạn vừa đếm hai thứ khác nhau là số khối bố cục và số bài trong một khối.

Trong `m07/solution/Builder/LandingPlans.cs`, tìm `new Articles("latest", 2)`. Thay số 2 lần lượt bằng 1 và 99. Dừng web, lưu tệp, chạy lại và tải lại trang sau mỗi lần sửa. `TakeLimit` giữ giá trị trong khoảng 1 đến 6. Nếu nguồn chỉ có bốn bài đã đăng, giới hạn 6 vẫn chỉ trả bốn bài. Trả giá trị về 2 rồi thử `/en-US/landing`.

::exercise{id="ex47-templates"}

::exercise{id="ex47-limit"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz47"}

## Debug và lỗi thường gặp {#debug}

Nếu thấy quá giới hạn, kiểm mapping TakeLimit và size của service. Nếu draft xuất hiện trong visitor, kiểm scope ở entry point và query. Nếu template không xuất hiện trong editor, xem register, page type restrictions và ứng dụng đã nạp assembly chưa.

## Tổng kết và nguồn {#summary}

Template tạo bố cục. Widget đọc đúng scope và áp limit. Kiểm hai vai trò khi được cấp sandbox.

[Developing page templates](https://docs.kentico.com/13/developing-websites/page-builder-development/developing-page-templates)
