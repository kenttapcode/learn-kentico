---
{
  "id": "d33",
  "weekId": "w05",
  "day": 33,
  "kind": "lesson",
  "title": "TreeNode, DocumentQuery và IPageRetriever",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d32"
  ],
  "outcomes": [
    "Xác định website, ngôn ngữ và phiên bản nội dung cần đọc.",
    "Dùng kho mẫu để kiểm tra ArticleService vẫn lấy đúng hai bài đầu."
  ],
  "tags": [
    "IPageRetriever",
    "DocumentQuery",
    "TreeNode"
  ],
  "sampleIds": [
    "demo-d33"
  ],
  "exerciseIds": [
    "ex33-repo",
    "ex33-context"
  ],
  "quizId": "quiz33",
  "compatibilityIds": [
    "page-retrieval"
  ],
  "sources": [
    {
      "title": "Working with pages in the API",
      "url": "https://docs.kentico.com/13/custom-development/working-with-pages-in-the-api",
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

M05 đổi nguồn đọc của ArticleService. Hãy giữ cùng contract rồi chạy test bằng fixture độc lập và build adapter dùng package chính thức.

Ôn [ngày 32](#/lesson/d32). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Giữ nguyên danh sách khi thay nguồn đọc {#theory}

Ở ngày 9, danh sách lấy dữ liệu từ các bài có sẵn trong bộ nhớ. Bây giờ `ReadAsync` nối hai bên. Phía CMS trả về các trang, còn `ArticleService` chỉ biết đọc `Article`. Đọc `Select` để xác định mỗi trang cung cấp những giá trị nào cho một bài viết.

Đọc ba tên trong ví dụ theo công việc mà mỗi tên đảm nhận.

- `TreeNode` biểu diễn một trang đã lấy được, gồm các thông tin để đọc nội dung của trang.
- `DocumentQuery` mô tả cần tìm những trang nào. Hai câu hỏi khác nhau là bài có đang được công bố hay không (`Published()`) và cần đọc dữ liệu của bản nào (`PublishedVersion()`).
- `IPageRetriever` là dịch vụ lấy trang trên website. Nó dùng thông tin của yêu cầu hiện tại để chọn website, ngôn ngữ và phiên bản phù hợp với người đọc hoặc người xem trước.

Trong dữ liệu mẫu, bạn chọn các giá trị đó qua `ContentScope`. Khi có CMS, kiểm chứng riêng cách chọn ngôn ngữ dự phòng và quyền đọc trên từng trang.

## Liên hệ với React và TypeScript {#comparison}

Adapter tương tự ranh giới data-access của app TypeScript. Service nhận Article qua interface; code UI không cần biết giá trị đến từ SQL, fixture hay CMS.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d33"}

Chạy dotnet run --project m05/solution/Trace -- retrieve. Breakpoint trong ArticleService cho thấy cùng contract M02. Sau đó build KenticoBridge và đọc phương thức RetrieveAsync theo page type Learning.Article và child path /Articles. Khi có instance, cắm adapter trong live site đã tích hợp và xác minh cùng fixture nghiệp vụ ở đúng site/culture.

## Áp dụng vào Corporate Website {#application}

Đầu ra domain tiếp tục cấp cho Home và Listing. M05 không cần EF Core để ghi bảng Kentico. Editor thao tác qua admin.

::compatibility{id="page-retrieval"}

## Thực hành {#exercises}

Từ `d33`, chạy `dotnet run --project m05/solution/Trace -- retrieve`. Lệnh chỉ in hai mã. Mở `m05/solution/Trace/Program.cs`, tìm `case "retrieve"` và lần ngược xem vì sao lại là hai mã đó.

- `scope` ở đầu tệp chọn website corporate, tiếng Việt và nội dung đã đăng. Bản nháp 2 bị loại dù có điểm cao.
- `FixtureArticleRepository` đưa các bài về kiểu dữ liệu mà `ArticleService` tuần 2 hiểu được. Bài 7 được 20 điểm. Hai bài 1 và 3 cùng 10 điểm nên bài 1 đứng trước.
- `PageAsync("", 1, 2, default)` lấy hai bài đầu. Kiểm tra xem màn hình có in `7,1`.

Đọc riêng `m05/kentico/KenticoArticleRepository.cs`. Đoạn gọi `IPageRetriever` dùng cho CMS. Kết quả của lệnh `retrieve` ở trên đến từ dữ liệu mẫu.

::exercise{id="ex33-repo"}

::exercise{id="ex33-context"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz33"}

## Debug và lỗi thường gặp {#debug}

Nếu query trả 0, kiểm class code, alias path, page type có dữ liệu đúng culture và request context. Nếu danh sách lẫn draft, kiểm đường dẫn public thực sự đang dùng phiên bản nào.

## Tổng kết và nguồn {#summary}

TreeNode là dữ liệu, DocumentQuery là truy vấn, IPageRetriever đưa ngữ cảnh request. Ghi lần chạy fixture và lần build bridge riêng.

[Working with pages in the API](https://docs.kentico.com/13/custom-development/working-with-pages-in-the-api)
