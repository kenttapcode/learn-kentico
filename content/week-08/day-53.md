---
{
  "id": "d53",
  "weekId": "w08",
  "day": 53,
  "kind": "lesson",
  "title": "Đo performance và cache",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d52"
  ],
  "outcomes": [
    "So số lần đọc nguồn của hai phiên bản với cùng dữ liệu.",
    "Kiểm tra thứ tự mã, ngôn ngữ và trạng thái đã đăng trước khi so thời gian."
  ],
  "tags": [
    "Performance",
    "Cache",
    "Measurement"
  ],
  "sampleIds": [
    "demo-d53"
  ],
  "exerciseIds": [
    "ex53-measure",
    "ex53-culture"
  ],
  "quizId": "quiz53",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Xperience cache dependencies",
      "url": "https://docs.kentico.com/13/configuring-xperience/configuring-caching/setting-cache-dependencies",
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

Widget baseline đọc snapshot để lấy danh sách rồi lại dùng dữ liệu lượt khác để map URL. Bạn cần đo thay đổi mà không làm lệch dữ liệu.

Ôn [ngày 52](#/lesson/d52). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Đếm số lần đọc cho cùng một kết quả {#theory}

Hãy so hai phiên bản với cùng yêu cầu lấy bài 7 và 1. Lượt đầu chưa có dữ liệu lưu sẵn (cold), lượt kế có thể dùng lại dữ liệu (warm). Ghi số lần đọc nguồn ở từng lượt. Chỉ so mức giảm khi cả hai bản vẫn cho đúng mã và thứ tự.

Trong M07, `RecentArticles` đọc nguồn để lấy các bài rồi lại lấy dữ liệu để ghép đường dẫn. Trong M08, `ContentFeatures` chọn cả bài và đường dẫn từ cùng một bản dữ liệu. Để đo riêng thay đổi đó, giữ nguyên tiếng Việt, chế độ đã đăng, số bài mỗi trang và thứ tự.

`CountedSource` đếm số lượt gọi nguồn mẫu. `Stopwatch` đo thời gian. Thời gian còn chịu ảnh hưởng của việc khởi động và tải máy, nên hai lần chạy có thể cho số mili giây khác nhau dù số lượt đọc giống hệt nhau. Để đánh giá SQL, cần đo truy vấn thực trong môi trường thử.

## Liên hệ với React và TypeScript {#comparison}

Tương tự đo fetch cold/warm trong UI. Một lượt đọc source fixture không phải một câu SQL. Phân biệt số gọi API, lượng dữ liệu và độ trễ.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d53"}

Chạy Bench vài lần. So count trước/sau, chỉ ghi thời gian quan sát nếu có và không dùng ngưỡng tuyệt đối. Chạy test cache D42 để so invalidation sau mô phỏng publish và kiểm en-US tách khỏi vi-VN.

## Áp dụng vào Corporate Website {#application}

Giữ cold/warm ở cùng môi trường đủ để đối chiếu patch. Khi phát hành, đo trên sandbox với cùng site/culture/filter và ghi số query thật.

## Thực hành {#exercises}

Từ `d53`, chạy `dotnet run --project m08/solution/Bench` hai lần. Mỗi lệnh tự đo cả lượt đầu (cold) và lượt kế tiếp trên cùng bộ nhớ đệm (warm). Đừng lấy lần chạy lệnh thứ hai làm số đo warm của lần đầu.

| Nhãn | Lượt đọc nguồn lần đầu | Lượt đọc thêm khi gọi lại | Mã bài |
|---|---|---|---|
| M07 | 2 | 1 | 7, 1 |
| M08 | 1 | 0 | 7, 1 |

Trong `m08/solution/Bench/Program.cs`, tìm `Reads++` và `source.Reads - coldReads`. Số 0 nghĩa là lần sau không gọi lại nguồn mẫu. Vẫn có hai bài để hiển thị. Chép `timing-ms` riêng cho từng lượt. Số này có thể thay đổi theo máy. Phép đo số truy vấn CMS thực tế thuộc PERF-01.

::exercise{id="ex53-measure"}

::exercise{id="ex53-culture"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz53"}

## Debug và lỗi thường gặp {#debug}

Nếu ID thay đổi, kiểm cache key, source hoặc sort. Nếu cold/warm đều 0, kiểm instrument gắn đúng scope và reset cache. Nếu count fixture giảm nhưng SQL chưa đo, giữ hai kết luận riêng.

## Tổng kết và nguồn {#summary}

So count trước/sau với cùng kết quả. Dùng số liệu thực của sandbox để đánh giá production.

[Xperience cache dependencies](https://docs.kentico.com/13/configuring-xperience/configuring-caching/setting-cache-dependencies)
