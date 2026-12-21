---
{
  "id": "d54",
  "weekId": "w08",
  "day": 54,
  "kind": "lesson",
  "title": "Kentico CI, staging và deployment",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d53"
  ],
  "outcomes": [
    "Chọn cách chuyển từng thay đổi về giao diện, cấu hình và nội dung.",
    "Thử quay lại gói ứng dụng cũ và xác định bước cần sao lưu dữ liệu."
  ],
  "tags": [
    "Kentico CI",
    "Content staging",
    "Deployment"
  ],
  "sampleIds": [
    "demo-d54"
  ],
  "exerciseIds": [
    "ex54-classify",
    "ex54-rollback"
  ],
  "quizId": "quiz54",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Setting up continuous integration",
      "url": "https://docs.kentico.com/13/developing-websites/setting-up-continuous-integration",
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

Đợt phát hành có một partial Razor, một field article và một bài đã publish. Xác định từng artifact trước khi lên lịch.

Ôn [ngày 53](#/lesson/d53). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Ba thay đổi đi đến môi trường thử bằng cách nào? {#theory}

Bạn vừa sửa file hiển thị Razor, thêm một trường dữ liệu và đăng một bài mới. Trước khi đọc quy trình, ghi mỗi thay đổi thành một dòng. Đánh dấu dòng nào có mặt trong kết quả của `dotnet publish`. Hai dòng còn lại cần được kiểm tra riêng khi chuyển môi trường CMS.

Giả sử cùng một lần phát hành có ba việc. Bạn sửa cách trình bày danh sách, thêm một trường cho bài viết và đăng một bài mới. Mỗi thay đổi được đưa sang môi trường thử theo một cách.

- **Gói ứng dụng** chứa phần mã đã biên dịch, giao diện và tài nguyên tĩnh.
- **Kentico CI** lưu các đối tượng cấu hình được hỗ trợ thành tệp trong `CIRepository` để nhóm kiểm tra thay đổi.
- **Content staging** chuyển nội dung đã chọn giữa các môi trường, theo từng tác vụ đồng bộ.

Kiểm tra trường mới đã sẵn sàng trước khi cho mã và bài viết phụ thuộc vào nó đi vào sử dụng. Với đối tượng có thể chuyển bằng nhiều cách, chọn một cách cho lần phát hành này để tránh chuyển trùng.

## Liên hệ với React và TypeScript {#comparison}

CI pipeline GitHub/Azure DevOps build code. Kentico CI là cơ chế dữ liệu cấu hình của CMS. Pipeline có thể gọi bước phù hợp theo runbook, còn hai khái niệm có đầu ra khác nhau.

## Chạy và lần theo ví dụ {#examples}

Đọc bảng trong `m08/RUNBOOK.md`. Hãy xem `DEV` là nơi chuẩn bị thay đổi, `STAGING` là nơi thử chúng. Bài này diễn tập trên máy cá nhân. Lệnh `publish` bên dưới tạo thư mục chứa ứng dụng có thể chạy. Để có một bản cũ và một bản mới để so sánh, hãy làm bước 1 của phần [thực hành](#/lesson/d54?section=exercises) trước khi chạy lệnh đó.

::sample{id="demo-d54"}

## Áp dụng vào Corporate Website {#application}

Nhánh M08 giao artifacts tách code, CIRepository và content. Ghi backup ID, smoke, phạm vi đổi và người quyết định rollback.

## Thực hành {#exercises}

Đọc bảng đầu `m08/RUNBOOK.md` và phân loại ba thay đổi. Với phần thực hành, chỉ dùng ứng dụng mẫu trên máy.

1. Trong một bản sao `d54`, tạo bản gốc bằng `dotnet publish m08/solution/Site -c Release -o ./fixture-baseline`. Đổi tiêu đề `Article Listing` trong `m07/solution/Web/Views/Landing/_Articles.cshtml` thành `Bài mới`. Chạy lệnh ở ví dụ để tạo bản thử trong `fixture-release`.
2. Từ thư mục ngày học, chuyển vào bản thử bằng `Set-Location ./fixture-release`. Chạy `dotnet ./ReleaseSite.dll --urls http://127.0.0.1:5169` rồi mở `http://127.0.0.1:5169/vi-VN/landing?category=cms`. Tìm tiêu đề Bài mới và mã 8.
3. Dừng bằng `Ctrl+C`. Chuyển sang bản cũ bằng `Set-Location ../fixture-baseline`. Chạy lại cùng lệnh `dotnet ./ReleaseSite.dll --urls http://127.0.0.1:5169`. Tải lại cùng URL. Tiêu đề phải trở về Article Listing, mã bài vẫn là 8.

Ghi đây là diễn tập quay lại gói ứng dụng cũ trên máy. Nếu thay đổi có cả cấu trúc dữ liệu và nội dung, đối chiếu kế hoạch khôi phục riêng trong runbook.

::exercise{id="ex54-classify"}

::exercise{id="ex54-rollback"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz54"}

## Debug và lỗi thường gặp {#debug}

Nếu staging task thiếu dependency, kiểm page type/fields ở đích và order. Nếu build đúng nhưng app lỗi, kiểm bindings, config và DB/hotfix tương ứng. Nếu rollback code không đọc được schema, áp dụng kế hoạch phục hồi đã được duyệt.

## Tổng kết và nguồn {#summary}

Runbook phải có source/destination, version, artifact, smoke test, backup và đường rollback. Fixture publish chạy loopback, staging runtime có trạng thái riêng.

[Setting up continuous integration](https://docs.kentico.com/13/developing-websites/setting-up-continuous-integration)
