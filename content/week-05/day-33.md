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
    "Giải thích request context và shape TreeNode.",
    "Thay repo bằng fake để test contract của ArticleService."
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

## Cơ chế cần nắm {#theory}

TreeNode đại diện cho trang đã tải. DocumentQuery mô tả truy vấn, có thể dùng riêng khi phải chỉ rõ site, culture và version. IPageRetriever của live site áp dụng ngữ cảnh request, dùng DocumentQuery/MultiDocumentQuery phía trong. Nó chọn site, culture, thiết lập gộp ngôn ngữ mặc định và version public hoặc preview phù hợp. Phân biệt Published() lọc trạng thái và PublishedVersion() chọn dữ liệu của phiên bản. Các ca quyền truy cập và hành vi nguồn thật cần sandbox.

## Liên hệ với React và TypeScript {#comparison}

Adapter tương tự ranh giới data-access của app TypeScript. Service nhận Article qua interface; code UI không cần biết giá trị đến từ SQL, fixture hay CMS.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d33"}

Chạy dotnet run --project m05/solution/Trace -- retrieve. Breakpoint trong ArticleService cho thấy cùng contract M02. Sau đó build KenticoBridge và đọc phương thức RetrieveAsync theo page type Learning.Article và child path /Articles. Khi có instance, cắm adapter trong live site đã tích hợp và xác minh cùng fixture nghiệp vụ ở đúng site/culture.

## Áp dụng vào Corporate Website {#application}

Đầu ra domain tiếp tục cấp cho Home và Listing. M05 không cần EF Core để ghi bảng Kentico. Editor thao tác qua admin.

::compatibility{id="page-retrieval"}

## Thực hành {#exercises}

Chia bằng chứng theo docs, build API và instance. Ghi riêng site, culture và chế độ preview trước khi so output.

Chạy dotnet run --project m05/solution/Trace -- retrieve. Theo dõi scope từ Program.cs vào FixtureArticleRepository. Ghi hai ID trả về trước khi đối chiếu cùng điều kiện trong adapter Kentico.

::exercise{id="ex33-repo"}

::exercise{id="ex33-context"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz33"}

## Debug và lỗi thường gặp {#debug}

Nếu query trả 0, kiểm class code, alias path, page type có dữ liệu đúng culture và request context. Nếu danh sách lẫn draft, kiểm đường dẫn public thực sự đang dùng phiên bản nào.

## Tổng kết và nguồn {#summary}

TreeNode là dữ liệu, DocumentQuery là truy vấn, IPageRetriever đưa ngữ cảnh request. Ghi lần chạy fixture và lần build bridge riêng.

[Working with pages in the API](https://docs.kentico.com/13/custom-development/working-with-pages-in-the-api)
