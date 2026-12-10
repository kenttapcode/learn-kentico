---
{
  "id": "d31",
  "weekId": "w05",
  "day": 31,
  "kind": "lesson",
  "title": "Page Types, fields và form controls",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d30"
  ],
  "outcomes": [
    "Thiết kế field cho Article và Category.",
    "Tạo hai Article cùng category và phân loại field bắt buộc."
  ],
  "tags": [
    "Page Types",
    "Fields",
    "Category"
  ],
  "sampleIds": [
    "demo-d31"
  ],
  "exerciseIds": [
    "ex31-fields",
    "ex31-category"
  ],
  "quizId": "quiz31",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Modeling content",
      "url": "https://docs.kentico.com/13tutorial/developer-tutorial/asp-net-core-development-tutorial/modeling-content",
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
      "lab-notes/KX13.md"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Editor cần nhập title, summary, body, category, ảnh và metadata. Hãy quyết định mỗi field lưu gì và editor nhập bằng control nào.

Ôn [ngày 30](#/lesson/d30). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Page type xác định cấu trúc trường và khả năng trang. Tên code dùng cho adapter. Kiểu dữ liệu xác định format lưu, form control quyết định giao diện để editor nhập. Ví dụ CategoryCode lưu text tham chiếu một mã category ổn định và chọn qua drop-down trong lab. Rank là số để sắp. SeoTitle và ảnh là tùy chọn, mapper sẽ fallback. Trạng thái publish là thuộc tính của vòng đời do CMS quản lý.

## Liên hệ với React và TypeScript {#comparison}

Một schema form TypeScript thường tách kiểu từ UI widget. Tương tự, CategoryCode có thể lưu string dù editor nhìn thấy selector với nhãn.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d31"}

Chạy model rồi đọc seed ID 1 và 3 có category web. Khi có instance, tạo Learning.Category có Code, Title; tạo Learning.Article và nhập hai bài cùng category web. Trong lab có thể dùng danh sách code cấu hình; dự án thật xác minh lookup hoặc selector phù hợp.

## Áp dụng vào Corporate Website {#application}

Các field này đi vào generated class ở D32. Adapter M05 sẽ đọc cùng mã, rồi M06 dùng Category để filter.

## Thực hành {#exercises}

Viết bảng code, type, required, control. Với media để trống trong một bài nhằm kiểm fallback.

Chạy dotnet run --project m05/solution/Trace -- model. Từ một dòng, xác định phần lưu trong database và phần editor thấy trên form. Dùng Title làm ví dụ rồi tự làm Rank và SeoTitle.

::exercise{id="ex31-fields"}

::exercise{id="ex31-category"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz31"}

## Debug và lỗi thường gặp {#debug}

Nếu category filter không khớp, kiểm record lưu Code hay nhãn. Khi mapper nhận chuỗi rỗng ở Rank, xem field được khai báo Integer và xử lý mặc định 0. Không thêm checkbox publish thay workflow.

## Tổng kết và nguồn {#summary}

Nộp hai bài cùng mã web và một trường tùy chọn rỗng. Giải thích cách đổi tên hiển thị Category mà không thay code.

[Modeling content](https://docs.kentico.com/13tutorial/developer-tutorial/asp-net-core-development-tutorial/modeling-content)
