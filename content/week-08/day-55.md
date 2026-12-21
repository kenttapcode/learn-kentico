---
{
  "id": "d55",
  "weekId": "w08",
  "day": 55,
  "kind": "lesson",
  "title": "Unit test, code review và bàn giao",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d54"
  ],
  "outcomes": [
    "Chạy lại phép kiểm tra chuyên mục từ thư mục mới giải nén.",
    "Ghi rõ cách tái hiện, kết quả quan sát và phần còn thiếu môi trường kiểm tra."
  ],
  "tags": [
    "Unit test",
    "Code review",
    "Bàn giao"
  ],
  "sampleIds": [
    "demo-d55"
  ],
  "exerciseIds": [
    "ex55-review",
    "ex55-handoff"
  ],
  "quizId": "quiz55",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "ASP.NET Core integration tests",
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
  },
  "extraQuizIds": [
    "quiz-week08"
  ]
}
---

## Mục tiêu buổi học {#overview}

Reviewer khác cần chạy lại bài từ thư mục `d55` mà không dùng trạng thái phiên của bạn. Chuẩn bị tên project, fixture, lệnh và expected output.

Ôn [ngày 54](#/lesson/d54). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Người khác có chạy lại được phép thử không? {#theory}

Đọc tên hàm kiểm thử dưới đây thành hai yêu cầu. Chọn chuyên mục phải đổi danh sách. Bỏ lựa chọn phải trả lại kết quả cũ. Ghi dữ liệu đầu vào và mã bài mong đợi cho từng yêu cầu trước khi so với các lệnh kiểm tra trong hàm.

Một phép kiểm tra nhỏ (**unit test**) trả lời một câu hỏi, chẳng hạn khi bỏ trống chuyên mục thì danh sách còn giống trước không. Kiểm tra tích hợp đi qua nhiều phần cùng lúc, chẳng hạn mở URL qua HTTP và kiểm các liên kết Razor đã tạo.

Khi đọc một thay đổi, hãy ghi rõ đầu vào, kết quả cần có và điều quan sát được. Đánh dấu `pass` nếu đạt, `fail` nếu đã chạy và sai, `not-run` nếu chưa chạy. Kết quả trình duyệt trên mẫu cục bộ và kết quả trên CMS cần ghi riêng.

## Liên hệ với React và TypeScript {#comparison}

Test component trong React có thể kiểm DOM, còn unit test C# kiểm service/record độc lập. Test integration xác nhận wiring của host, cookie, model binding và view được chạy cùng nhau.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d55"}

Sao chép `d55` sang thư mục tạm, mở bản sao, đọc `m08/README.md` và chạy build/test theo thứ tự. Dùng checklist review: đầu vào, hành vi happy path, empty/error, culture, scope, trạng thái. Trong 15 phút quiz, làm cả quiz D55 và quiz ôn tuần 8, mỗi quiz có 5 câu và lịch sử độc lập.

## Áp dụng vào Corporate Website {#application}

M08 chuẩn bị bàn giao cho người vận hành và reviewer. Giữ evidence của fixture tách khỏi PB, FB, OPS và PERF của sandbox.

## Thực hành {#exercises}

Chạy `dotnet test m08/solution/Checks` từ `d55`. Tìm `CategoryChangesTheListAndEmptySelectionPreservesDefault` trong `m08/solution/Checks/FeatureTests.cs`.

- `original` lấy danh sách cũ. Dòng so sánh với `Category = ""` kiểm tra người không chọn chuyên mục vẫn thấy danh sách cũ.
- `filtered` lấy chuyên mục CMS ở `vi-VN`. Kết quả phải là đúng một mã 8.
- `english` dùng cùng chuyên mục ở `en-US`. `english.Count` phải bằng 0.

Chọn một dòng và thử viết nhận xét như khi đọc mã của đồng đội. Ghi tệp, dữ liệu vào, lỗi phép kiểm tra có thể bắt và cách chạy lại. Nếu chưa phát hiện lỗi thật, ghi đó là rủi ro đã có phép kiểm tra bảo vệ.

::exercise{id="ex55-review"}

::exercise{id="ex55-handoff"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz55"}

::quiz{id="quiz-week08"}

## Debug và lỗi thường gặp {#debug}

Nếu test chỉ chạy trên máy tác giả, xem project references và fixture có nằm trong `d55` không. Nếu archive thiếu quiz cũ, tránh sửa câu hỏi revision đã phát hành, tạo revision phù hợp. Nếu test khác culture, kiểm fixture và định dạng log.

## Tổng kết và nguồn {#summary}

Nộp lệnh đã thực hiện, version, expected/observed, artifact và việc còn phải xác minh. Điểm của hai quiz được lưu độc lập.

[ASP.NET Core integration tests](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0)
