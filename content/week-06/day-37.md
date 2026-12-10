---
{
  "id": "d37",
  "weekId": "w06",
  "day": 37,
  "kind": "lesson",
  "title": "Tối ưu truy xuất và repository",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d36"
  ],
  "outcomes": [
    "Định nghĩa projection nhỏ và sort ổn định.",
    "Phân biệt logic fixture với truy vấn tại nguồn chưa đo."
  ],
  "tags": [
    "DocumentQuery",
    "Pagination",
    "Repository"
  ],
  "sampleIds": [
    "demo-d37"
  ],
  "exerciseIds": [
    "ex37-columns",
    "ex37-stable-page"
  ],
  "quizId": "quiz37",
  "compatibilityIds": [
    "page-retrieval"
  ],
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

Listing chỉ cần title và URL. Kéo cả body rồi mới cắt trang làm tăng lượng dữ liệu không cần thiết.

Ôn [ngày 36](#/lesson/d36). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Đặt filter có thể dịch và sort trước paging. Cột projection phải chứa dữ liệu cần để nhận dạng và render; tránh giảm cột trước khi hiểu cache dependency hoặc URL fields. DocumentQuery Page dùng chỉ số bắt đầu từ 0. D40 đưa page UI bắt đầu từ 1 nên adapter chuyển page-1. Sort Rank giảm rồi NodeID tăng tạo thứ tự xác định. Fixture so ID, còn số query và SQL cần đo trong sandbox.

## Liên hệ với React và TypeScript {#comparison}

Trong app React, cắt mảng tại client vẫn phải tải cả mảng. Cắt ở API/provider tránh chuyển mọi hàng. Test Array và test SQL là hai mức riêng.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d37"}

Đọc ListingAsync và chọn lại phần title/rank. Ở M06 chạy category=web&page=1 và page=2. Đối chiếu sang seed, rồi lập kế hoạch đo trên sandbox cùng một filter, thứ tự, page size và culture. Chạy một lần cache lạnh và một lần cache ấm đã ghi rõ.

## Áp dụng vào Corporate Website {#application}

Contract của M05 cho phép chuyển source. Giữ projection tại nguồn ở adapter có provider; service fixture vẫn chạy C# trên mảng.

::compatibility{id="page-retrieval"}

## Thực hành {#exercises}

Khi so hiệu năng thật, ghi số query, số hàng và dữ liệu trả với và không có projection. Ca chưa có SQL CMS ghi not-run.

Bắt đầu ở m05/kentico/KenticoArticleRepository.cs và m06/solution/Core/ContentFeatures.cs trong ZIP. Đánh dấu field dùng làm khóa, để sắp và để render. Thử page 1 rồi page 2 với cùng category.

::exercise{id="ex37-columns"}

::exercise{id="ex37-stable-page"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz37"}

## Debug và lỗi thường gặp {#debug}

Nếu mất title, kiểm columns chứa Title và DocumentName. Nếu trang trùng ID, xem rank hòa và chuyển chỉ số trang. Nếu kết quả SQL không giống test, kiểm culture/site và field code.

## Tổng kết và nguồn {#summary}

Filter → sort → page → project. Dùng thứ tự ổn định và ghi địa điểm thực thi trong evidence.

[Reference DocumentQuery methods](https://docs.kentico.com/13/custom-development/working-with-pages-in-the-api/reference-documentquery-methods)
