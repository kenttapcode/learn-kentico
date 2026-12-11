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
    "Tự trace request, sửa lỗi và thêm một test.",
    "Nộp patch, log kiểm, giải thích và kế hoạch triển khai/rollback."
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

Bạn nhận ticket tích hợp từ M08. Mở m08/starter/ASSESSMENT.md trong ZIP. Làm trên bản sao riêng trước khi đọc lại reference solution.

Ôn [ngày 55](#/lesson/d55). Dành 20 phút trace request, 40 phút sửa ticket và viết test, 20 phút lập release plan, 20 phút quiz và 20 phút đối chiếu bằng chứng.

## Cơ chế cần nắm {#theory}

Ghi đường đi của request từ route/culture tới controller, widget service và Razor. Tái hiện lỗi related với tài liệu D52. Viết một ca test thêm có input/expected rõ. Sau sửa, chạy hồi quy và xác nhận output giống yêu cầu, kể cả case dữ liệu rỗng.

## Chạy và lần theo ví dụ {#examples}

Tại localhost, đối chiếu /en-US/landing?category=web, /vi-VN/landing?category=cms và /vi-VN/articles/razor. Ghi IDs, version cần thiết và kết quả HTTP.

## Áp dụng vào Corporate Website {#application}

Bàn giao patch, lệnh build/test, ma trận release và checklist những thao tác editor cần cấp sandbox. Dùng rubric trong tài liệu capstone.

## Thực hành {#exercises}

Trong bản sao seed, thêm một bài public cùng category web, rank 20 và ID 9. Tự dự đoán các ID của related khi mở ID 7 và limit bằng 2, rồi viết assertion trước khi chạy. Giữ bản seed gốc để chạy bộ hồi quy.

Rubric 100 điểm gồm trace 20, feature/sửa lỗi 25, test ca biên 20, public/preview/culture và version 15, runbook/rollback 10 và quiz cuối 10. Mốc tự đánh giá là 75/100. Ghi điểm quiz cuối riêng với hai quiz D55.

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz56"}

## Debug và lỗi thường gặp {#debug}

Nếu lỗi không tái hiện, tạo bản sao starter có cùng seed, chỉ đổi predicate liên quan. Nếu artifact thiếu RCL view hoặc assets, kiểm publish output và smoke trên loopback trước khi báo bàn giao.

## Tổng kết và nguồn {#summary}

Nộp patch có diff rõ, log đỏ/xanh, release plan và điều kiện mở lại PB-01..04, FB-01, OPS-01..03 và PERF-01. Đối chiếu rubric capstone.

[Deploying websites](https://docs.kentico.com/13/deploying-websites)
