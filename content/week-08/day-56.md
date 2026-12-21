---
{
  "id": "d56",
  "weekId": "w08",
  "day": 56,
  "kind": "final",
  "title": "Final assessment",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d55"
  ],
  "outcomes": [
    "Tự lần theo một yêu cầu, sửa lỗi gợi ý và kiểm tra thêm một trường hợp mới.",
    "Bàn giao mã sửa, kết quả kiểm tra và kế hoạch phát hành có cách quay lại bản cũ."
  ],
  "tags": [
    "Final assessment",
    "Patch",
    "Runbook"
  ],
  "sampleIds": [],
  "exerciseIds": [],
  "quizId": "quiz56",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Deploying websites",
      "url": "https://docs.kentico.com/13/deploying-websites",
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

Mở `m08/starter/ASSESSMENT.md` trong `d56`. Bạn sẽ theo dõi một yêu cầu lọc bài, sửa lỗi gợi ý bài đang đọc, viết thêm một phép kiểm tra và lập kế hoạch đưa thay đổi vào sử dụng. Hãy làm trên bản sao của cả thư mục để còn bộ dữ liệu gốc đối chiếu.

Ôn [ngày 55](#/lesson/d55). Dành 20 phút lần theo yêu cầu, 40 phút sửa lỗi và viết phép kiểm tra, 20 phút lập kế hoạch phát hành, 20 phút làm quiz và 20 phút đối chiếu kết quả.

## Cơ chế cần nắm {#theory}

Bạn cần giải thích được vì sao danh sách thay đổi khi đổi ngôn ngữ, vì sao bài đang đọc không được tự gợi ý và làm sao kiểm tra bản sửa. Trước khi đọc đáp án, ghi riêng dự đoán cho từng URL và cho bài 7 sau khi thêm bài mới.

## Chạy và lần theo ví dụ {#examples}

Dùng bản sao `d56` còn nguyên dữ liệu. Từ thư mục có `global.json`, chạy lệnh sau.

```powershell
dotnet run --project m08/solution/Site -- --urls http://127.0.0.1:5169
```

Mở `http://127.0.0.1:5169/en-US/landing?category=web`, rồi `/vi-VN/landing?category=cms`. Ghi thứ tự `data-id` trong Article Listing và giải thích đường đi như [ngày 50](#/lesson/d50?section=exercises). Mở `/vi-VN/articles/razor`, ghi mã bài liên quan. Dừng web bằng `Ctrl+C` và thực hiện [ba lượt kiểm tra ngày 52](#/lesson/d52?section=exercises) trên bộ dữ liệu gốc.

## Áp dụng vào Corporate Website {#application}

Giữ bản sao đã sửa để chạy lại `dotnet test m06/solution/Checks` và `dotnet test m08/solution/Checks`. Dùng `m08/RUNBOOK.md` để lập kế hoạch cho ba thay đổi gồm giao diện Razor, trường của loại trang và bài đã đăng. Ghi riêng các thao tác CMS còn cần sandbox.

## Thực hành {#exercises}

**Ca mới cho bài 7**. Dùng một bản sao khác của cả thư mục ngày học. Dữ liệu mới sẽ thay đổi thứ tự danh sách, nên phép thử này chạy riêng với bộ kiểm tra gốc.

1. Mở `m05/solution/Content/FixtureSource.cs`, tìm `Vietnamese()`. Trong mảng đầu, thêm dòng trang bên dưới ngay **trước** dòng có mã 8. Trong mảng thứ hai, thêm dòng nội dung cũng trước mã 8. Cả hai đều mang mã 9. Nếu thiếu dòng trang, `ToItems` không tìm được đường dẫn và sẽ bỏ bài.

```csharp
// Mảng trang
new(9, 11, 5, false, "Bài thử", "/vi-VN/articles/test-9", "Article"),
// Mảng nội dung
new(9, "Bài thử", "Tóm tắt", "Nội dung", "web", 20),
```

2. Khi đang xem bài 7, bỏ chính mã 7 rồi xếp các bài `web` còn lại theo điểm giảm dần, mã tăng dần. Ghi hai mã đứng đầu. Mở `m06/solution/Checks/ContentTests.cs`, thêm hàm sau bên trong lớp `ContentTests`. Điền hai số dự đoán thay cho `0, 0` trước khi chạy.

```csharp
[TestMethod]
public async Task RelatedForSeven()
{
    var features = new ContentFeatures(new PublicationCache(source));
    var rows = await features.RelatedAsync(Vietnamese, 7, "web", default);
    CollectionAssert.AreEqual(new[] { 0, 0 }, rows.Select(a => a.Id).ToArray());
}
```

3. Chạy `dotnet test m06/solution/Checks --filter RelatedForSeven`. Đối chiếu ở phần tổng kết sau khi làm quiz. Trở về bản có dữ liệu gốc để chạy toàn bộ các phép kiểm tra.

Thang tự chấm 100 điểm gồm lần theo yêu cầu 20, tính năng và sửa lỗi 25, kiểm tra ca biên 20, phân biệt công khai, xem trước, ngôn ngữ và phiên bản 15, kế hoạch vận hành và quay lại bản cũ 10, quiz cuối 10. Mốc tự đánh giá là 75/100. Ghi điểm quiz cuối riêng với hai quiz ngày 55.

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz56"}

## Debug và lỗi thường gặp {#debug}

Nếu phép thử mới không được tìm thấy, kiểm tra `[TestMethod]`, tên `RelatedForSeven` và đúng bản sao đang mở. Nếu chỉ thấy một mã trong kết quả, so mã 9 ở hai mảng và kiểm tra giá trị `"Article"` của loại trang. Nếu test cũ về phân trang cũng đổi kết quả, hãy kiểm tra mình đang dùng bộ dữ liệu nào.

## Tổng kết và nguồn {#summary}

**Đối chiếu sau khi làm**. Trên dữ liệu gốc, tiếng Anh lọc `web` cho 1, 3. Tiếng Việt lọc `cms` cho 8. Bài 1 gợi ý 7, 3. Ở ca mới, khi mở bài 7, bài 9 được 20 điểm đứng đầu. Hai bài 1 và 3 cùng 10 điểm nên chọn 1. Hai số trong phép kiểm tra phải là `9, 1`.

Bàn giao sơ đồ, phần mã đã sửa, kết quả lúc lỗi và sau khi sửa, phép thử mới và kế hoạch vận hành. Ghi rõ phần chưa thể xác nhận trên CMS.

[Deploying websites](https://docs.kentico.com/13/deploying-websites)
