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
    "Đọc kiểu dữ liệu, cách nhập và quy tắc bắt buộc của từng trường.",
    "Tìm các bài cùng chuyên mục, kể cả những bài trùng tên."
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

## Từ ô nhập đến trường dữ liệu {#theory}

Đọc dòng `Title` trong ví dụ như một mô tả cho người làm biểu mẫu. Tên trường là Title, nhập tối đa 120 ký tự, bắt buộc điền và hiển thị bằng ô văn bản. Hãy dùng đúng bốn câu hỏi này cho `Rank`. Giá trị `false` ở vị trí thứ ba cho biết có thể bỏ trống.

**Page type** quy định loại trang này có những trường nào. Với mỗi trường, tách ba điều. Mã trường cho chương trình biết cần đọc gì. Kiểu dữ liệu cho biết có thể lưu giá trị nào. Công cụ nhập liệu trên biểu mẫu (form control) là thứ biên tập viên dùng để đặt giá trị.

Ví dụ, `CategoryCode` lưu chữ `web`, nhưng người nhập chỉ cần chọn một mục trong danh sách. `Rank` là số dùng để xếp thứ tự. `SeoTitle` và ảnh có thể bỏ trống nên giao diện cần có cách xử lý khi thiếu. Việc bài đã xuất bản hay chưa do quy trình của CMS quản lý.

## Liên hệ với React và TypeScript {#comparison}

Một schema form TypeScript thường tách kiểu từ UI widget. Tương tự, CategoryCode có thể lưu string dù editor nhìn thấy selector với nhãn.

## Chạy và lần theo ví dụ {#examples}

Lệnh bên dưới đọc cấu hình `Learning.Article` từ `m05/solution/Content/PageTypes.cs`. Sau khi chạy, mở `FixtureSource.cs` cùng thư mục và tìm những bài có mã chuyên mục `web`. Với sandbox có quyền tạo nội dung, bạn có thể thử tạo chuyên mục gồm `Code`, `Title` rồi gán cùng mã đó cho hai bài.

::sample{id="demo-d31"}

## Áp dụng vào Corporate Website {#application}

Các field này đi vào generated class ở D32. Adapter M05 sẽ đọc cùng mã, rồi M06 dùng Category để filter.

## Thực hành {#exercises}

Từ `d31`, chạy `dotnet run --project m05/solution/Trace -- model`. Đây là danh sách **định nghĩa trường**, nên bạn sẽ thấy `Title` thay vì “Razor”.

Đọc `Title | Text(120) | required | Text input` thành một câu. Trường có mã Title, lưu văn bản tối đa 120 ký tự, bắt buộc nhập và hiện thành ô gõ chữ. Làm tương tự với `Rank` và `SeoTitle`. Từ `optional` nghĩa là có thể để trống.

Trong `m05/solution/Content/PageTypes.cs`, tìm `CategoryCode`. Mở `Models.cs` để thấy trong bản ghi `ArticleVersion` của dữ liệu mẫu, mã đó được giữ ở thuộc tính `Category`.

::exercise{id="ex31-fields"}

::exercise{id="ex31-category"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz31"}

## Debug và lỗi thường gặp {#debug}

Nếu lọc `web` không ra bài, kiểm tra xem bạn đã lưu mã `web` hay nhãn hiển thị. Nếu lệnh `model` chỉ in tên trường mà không có tên bài, đó là kết quả đúng. Dữ liệu bài viết nằm trong `FixtureSource.cs`.

## Tổng kết và nguồn {#summary}

Nộp hai bài cùng mã web và một trường tùy chọn rỗng. Giải thích cách đổi tên hiển thị Category mà không thay code.

[Modeling content](https://docs.kentico.com/13tutorial/developer-tutorial/asp-net-core-development-tutorial/modeling-content)
