---
{
  "id": "d40",
  "weekId": "w06",
  "day": 40,
  "kind": "lesson",
  "title": "Search, filtering, pagination và related articles",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d39"
  ],
  "outcomes": [
    "Kiểm hai trang không trùng ID và giữ query.",
    "Trả trạng thái rỗng và related loại bài hiện tại."
  ],
  "tags": [
    "Search",
    "Filtering",
    "Related"
  ],
  "sampleIds": [
    "demo-d40"
  ],
  "exerciseIds": [
    "ex40-filter",
    "ex40-related"
  ],
  "quizId": "quiz40",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Reference DocumentQuery methods",
      "url": "https://docs.kentico.com/13/custom-development/working-with-pages-in-the-api/reference-documentquery-methods",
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
      "m06/solution/Web/Views/Content/Info.cshtml"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Visitor tìm Razor trong category Web và xem bài liên quan. Hai bài cùng title vẫn cần dẫn đến URL đúng và giữ thứ tự ổn định.

Ôn [ngày 39](#/lesson/d39). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Áp dụng category chính xác, kết hợp keyword tìm trong title hoặc summary. Sort rank giảm, ID tăng rồi cắt trang. Total đếm sau filter nhưng trước Skip/Take để tạo link Next. Related lấy cùng category và loại ID hiện tại, vì title có thể trùng. Query string giữ cả q và category trong link phân trang. Fixture dùng OrdinalIgnoreCase. Trên SQL/CMS, xác minh collation, logic dịch và cơ chế index nếu mở rộng toàn văn.

## Liên hệ với React và TypeScript {#comparison}

Array.filter/sort/slice gần với cách fixture hoạt động. Khi truy vấn CMS, đưa phần dịch được vào provider trước khi lấy dữ liệu. Tránh dùng cùng một hàm để suy hành vi search Unicode của SQL.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d40"}

Mở listing size 2 mặc định và lọc category=web. Theo link Next. Gõ keyword RAZOR, xác nhận hai ID cùng title và link khác nhau. Thử một query rỗng kết quả. Sang Detail Razor và kiểm related 7,3, vắng ID 1.

## Áp dụng vào Corporate Website {#application}

M06 bàn giao tính năng tìm/lọc cho visitor. Dữ liệu nhìn thấy vẫn chịu site/culture và chế độ đọc đã chọn.

## Thực hành {#exercises}

Ghi bộ ID theo từng URL. So Title giống nhưng ID và Path khác để đảm bảo dùng đúng khóa.

Chạy Web M06. Mở /vi-VN/articles?category=web&page=1, đi bằng link trang sau và ghi lại URL. Với slug razor, so từng ID gợi ý với ID của trang hiện tại.

::exercise{id="ex40-filter"}

::exercise{id="ex40-related"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz40"}

## Debug và lỗi thường gặp {#debug}

Nếu filter rớt khi đổi trang, kiểm route values của tag helper. Nếu ID xuất hiện hai trang, kiểm tie-break và offset. Nếu related tự chứa hiện tại, kiểm predicate trước Take.

## Tổng kết và nguồn {#summary}

AND theo category và keyword, OR giữa title với summary, sort ổn định, giữ query giữa các trang và loại ID khỏi related.

[Reference DocumentQuery methods](https://docs.kentico.com/13/custom-development/working-with-pages-in-the-api/reference-documentquery-methods)
