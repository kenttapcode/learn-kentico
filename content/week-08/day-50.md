---
{
  "id": "d50",
  "weekId": "w08",
  "day": 50,
  "kind": "lesson",
  "title": "Đọc source và kiến trúc dự án",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d49"
  ],
  "outcomes": [
    "Theo dõi một yêu cầu từ URL đến từng liên kết trong danh sách.",
    "Tìm nơi thay cách chọn bài mà vẫn dùng lại giao diện cũ."
  ],
  "tags": [
    "Source reading",
    "Composition root",
    "Trace"
  ],
  "sampleIds": [
    "demo-d50"
  ],
  "exerciseIds": [
    "ex50-trace",
    "ex50-extension"
  ],
  "quizId": "quiz50",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "ASP.NET Core integration",
      "url": "https://docs.kentico.com/13/developing-websites/developing-xperience-applications-using-asp-net-core",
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

Bạn tiếp nhận một ticket cho Article Listing. Trước khi sửa, tìm đúng nơi tạo host và nơi đưa dữ liệu vào widget.

Ôn [ngày 49](#/lesson/d49). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Từ URL đến đoạn code chọn bài {#theory}

Trên đường dẫn `/en-US/landing?category=web`, đánh dấu hai giá trị có thể làm thay đổi kết quả là `en-US` và `web`. Theo chúng từ hàm xử lý yêu cầu đến `LoadAsync`. Nếu có nhiều lớp cùng thực hiện `ILandingArticles`, xem nơi đăng ký trong `Program.cs` để biết lớp nào đang được dùng.

Khi thấy `ILandingArticles` trong `LandingController`, bạn mới biết chương trình cần một dịch vụ lấy bài. Mở `Program.cs` để biết lớp nào thực hiện việc đó. Trong M08, sau `AddBuilderFixture`, chương trình đăng ký `CategoryArticles` cho giao diện này.

`LandingController.Read` gom dữ liệu thành `LandingView`. `CategoryArticles` nhờ `ContentFeatures` chọn bài. Razor chỉ còn việc tạo danh sách liên kết. Nếu cần đổi điều kiện chọn bài, hãy tìm chỗ gọi dịch vụ trước khi sửa giao diện. Với lớp được sinh từ định nghĩa CMS, giữ phần xử lý riêng để không bị ghi đè khi sinh lại.

## Liên hệ với React và TypeScript {#comparison}

Bắt đầu ở route giống truy dấu route React. MVC bổ sung host DI, repository và render trên server. Tìm cạnh ProjectReference để biết mã nằm ở milestone nào.

## Chạy và lần theo ví dụ {#examples}

Từ `d50`, chạy `dotnet run --project m08/solution/Site -- --urls http://127.0.0.1:5169`. Thêm đường dẫn trong yêu cầu bên dưới vào sau `http://127.0.0.1:5169`.

::sample{id="demo-d50"}

Mở m08/solution/Site/Program.cs, tìm AddBuilderFixture và registration thay thế. Đặt breakpoint trong Controller.Read rồi CategoryArticles.LoadAsync. Cuối cùng mở _Articles.cshtml để thấy view nhận ListingItem. Trong KenticoBridge xem cách RegisterWidget và Properties định nghĩa điểm mở rộng.

## Áp dụng vào Corporate Website {#application}

Cùng MVC view dùng được cho M07 và M08 vì hợp đồng ILandingArticles giữ ổn định. D51 đổi nguồn đọc có category ở đây.

## Thực hành {#exercises}

Mở `/en-US/landing?category=web`. Từ tiêu đề Article Listing trong **Elements**, tìm `data-id` rồi lần theo cùng một yêu cầu qua bốn tệp.

| Tệp | Giá trị hoặc câu hỏi cần ghi |
|---|---|
| `m08/solution/Site/Program.cs` | `ILandingArticles` được nối với lớp nào? |
| `m07/solution/Web/LandingController.cs` | `Index` nhận `en-US` và `web`. `Read` đưa mã chuyên mục vào `config` ở đâu? |
| `m08/solution/Features/CategoryArticles.cs` | `LoadAsync` truyền ngôn ngữ, chuyên mục và giới hạn 2 cho `ListAsync` thế nào? |
| `m07/solution/Web/Views/Landing/_Articles.cshtml` | Từng `row.Id` và `row.Path` xuất hiện ở thuộc tính HTML nào? |

Đổi riêng `en-US` thành `vi-VN`. Hai danh sách cùng lọc `web`, nhưng bài 7 chỉ có ở tiếng Việt.

::exercise{id="ex50-trace"}

::exercise{id="ex50-extension"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz50"}

## Debug và lỗi thường gặp {#debug}

Nếu breakpoint vào RecentArticles khi chạy M08, kiểm host và registration. Nếu view không đổi, kiểm Model/Culture và project được start. Nếu class sinh bị sửa nhầm, quay lại schema/generate rồi map ở adapter.

## Tổng kết và nguồn {#summary}

Đi từ Program đến action, service, source và Razor. Đặt breakpoint tại biên giữa hai lớp để kiểm giả định của bạn.

[ASP.NET Core integration](https://docs.kentico.com/13/developing-websites/developing-xperience-applications-using-asp-net-core)
