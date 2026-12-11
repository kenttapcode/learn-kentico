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
    "Phân biệt template với widget data source.",
    "Kiểm limit và chỉ đọc nội dung public trong fixture."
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

## Cơ chế cần nắm {#theory}

Page template là cấu hình khung toàn trang, được đăng ký với RegisterPageTemplate. Article Listing là widget đọc dữ liệu và nhận Limit riêng. Fixture dùng Landing và Content; RecentArticles gọi ArticleService từ M02 với fixture scope Published rồi map URL. Clamp limit trong khoảng 1–6. D51 bổ sung category bằng service M06. Sandbox chạy widget Core dùng truy vấn Kentico và context live site đã cấu hình.

## Liên hệ với React và TypeScript {#comparison}

Template giống page-level layout trong React. Widget tự lấy projection nhỏ rồi đưa vào view. Layout không nên chép lại điều kiện lọc bài.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d47"}

Mở Landing và Content. Đếm các data-id trong Article Listing. Đổi limit trong bản sao code thành 1 và thử lại. Sandbox chọn template trên page type phù hợp, đặt widget và test công khai bằng visitor.

## Áp dụng vào Corporate Website {#application}

Giữ filter ở service. Contact Form tiếp tục nằm cuối landing fixture, còn sandbox thêm Form widget ở zone phù hợp.

## Thực hành {#exercises}

Lập test giới hạn mặc định 2, giới hạn nhỏ 1 và scope khác culture. Ghi PB-04 cho runtime CMS.

Mở /vi-VN/landing và /vi-VN/content. Đếm data-section cho từng trang trước, sau đó sửa Limit của Articles trong LandingPlans.cs và đếm widget cards. Ghi số bài hiện có trong seed khi thử giới hạn 99.

::exercise{id="ex47-templates"}

::exercise{id="ex47-limit"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz47"}

## Debug và lỗi thường gặp {#debug}

Nếu thấy quá giới hạn, kiểm mapping TakeLimit và size của service. Nếu draft xuất hiện trong visitor, kiểm scope ở entry point và query. Nếu template không xuất hiện trong editor, xem register, page type restrictions và ứng dụng đã nạp assembly chưa.

## Tổng kết và nguồn {#summary}

Template tạo bố cục. Widget đọc đúng scope và áp limit. Kiểm hai vai trò khi được cấp sandbox.

[Developing page templates](https://docs.kentico.com/13/developing-websites/page-builder-development/developing-page-templates)
