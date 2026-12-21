---
{
  "id": "d52",
  "weekId": "w08",
  "day": 52,
  "kind": "lesson",
  "title": "Sửa lỗi và refactor",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d51"
  ],
  "outcomes": [
    "Tái hiện lỗi bài đang đọc xuất hiện trong phần gợi ý.",
    "Sửa điều kiện lọc để giữ bài trùng tên có mã khác."
  ],
  "tags": [
    "Debug",
    "Regression test",
    "Related"
  ],
  "sampleIds": [
    "demo-d52"
  ],
  "exerciseIds": [
    "ex52-red",
    "ex52-green"
  ],
  "quizId": "quiz52",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "ASP.NET Core integration testing",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0",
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

Ticket báo bài Razor lại hiển thị trong related của chính nó, trong khi vẫn có một bài khác cũng tên Razor.

Ôn [ngày 51](#/lesson/d51). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Loại bài hiện tại khi hai bài trùng tên {#theory}

Trang đang mở là bài 1, tên Razor. Bài 7 cũng tên Razor nhưng có đường dẫn khác. Lọc theo tên sẽ loại nhầm cả hai. Hãy ghi mã của trang đang mở rồi theo từng bước trong `RelatedAsync`.

| Bước | Mã còn lại |
|---|---|
| Các bài thuộc `web` theo thứ tự khai báo | 3, 1, 7 |
| Loại bài đang mở có mã 1 | 3, 7 |
| Xếp điểm cao trước, lấy tối đa hai bài | 7, 3 |

Nếu lấy hai bài trước rồi mới loại bài 1 thì chỉ còn 7. Vị trí đặt điều kiện cũng quan trọng như chính điều kiện đó.

## Liên hệ với React và TypeScript {#comparison}

Đây là regression test tương tự snapshot state sau sửa reducer. Tiêu chí tốt là kiểm ID bất kể title trùng và giữ API nhỏ xung quanh logic.

## Chạy và lần theo ví dụ {#examples}

Sao chép **cả thư mục `d52`** để giữ nguyên các đường dẫn giữa dự án. Mở terminal ở bản sao, chạy lệnh dưới đây. Bản mẫu đã có cách sửa đúng, nên lần đầu phép kiểm tra phải đạt. Bạn sẽ cố ý tạo lại lỗi trong bản sao để xem phép kiểm tra có phát hiện được hay không.

::sample{id="demo-d52"}

## Áp dụng vào Corporate Website {#application}

M08 ghi patch nhỏ và log đỏ/xanh. Cách sửa không đổi contract của view và không làm thay quy tắc sort.

## Thực hành {#exercises}

1. Mở `m06/solution/Core/ContentFeatures.cs` trong bản sao. Tìm `RelatedAsync`, dòng `data.Articles.Where(...)`. Chỉ bỏ phần `article.Id != id && `, giữ nguyên điều kiện chuyên mục và các dòng `OrderByDescending`, `ThenBy`, `Take(2)` phía dưới.
2. Lưu rồi chạy lại lệnh ở ví dụ. Trong `m06/solution/Checks/ContentTests.cs`, xem phép so sánh cuối của `ListingHasStablePagesRelatedAndEmptyResults`. Test phải báo lỗi vì đang nhận 7, 1 thay cho 7, 3.
3. Khôi phục điều kiện loại mã hiện tại, chạy lại để thấy test đạt. Nếu cần xem HTML, chạy web theo `m08/README.md`, mở `/vi-VN/articles/razor` và đối chiếu các liên kết liên quan với `/vi-VN/articles/razor-notes`.

::exercise{id="ex52-red"}

::exercise{id="ex52-green"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz52"}

## Debug và lỗi thường gặp {#debug}

Nếu test vẫn xanh ở bản lỗi, xem seed có tạo tình huống bài hiện tại nằm trong top 2 không. Nếu bỏ nhầm bài trùng title, kiểm predicate theo Id. Nếu refactor tạo link sai, kiểm ToItems và node path/trường DTO.

## Tổng kết và nguồn {#summary}

Cần test đỏ vì đúng nguyên nhân rồi xanh sau khi sửa. Bài hiện tại được loại trước khi Take.

[ASP.NET Core integration testing](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0)
