---
{
  "id": "d30",
  "weekId": "w05",
  "day": 30,
  "kind": "lesson",
  "title": "Sites, Pages và content tree",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d29"
  ],
  "outcomes": [
    "Tìm trang cha và thứ tự của một trang trong cây nội dung.",
    "Phân biệt mã trang, đường dẫn trong cây và địa chỉ mà khách truy cập."
  ],
  "tags": [
    "Content tree",
    "Site",
    "Node"
  ],
  "sampleIds": [
    "demo-d30"
  ],
  "exerciseIds": [
    "ex30-parents",
    "ex30-scope"
  ],
  "quizId": "quiz30",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Working with pages",
      "url": "https://docs.kentico.com/13/managing-website-content/working-with-pages",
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

Editor quản lý Trang chủ, Giới thiệu và Bài viết trong một cây. Cùng cấu trúc này có thể có URL khác nhau giữa hai culture.

Ôn [ngày 29](#/lesson/d29). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Tìm trang cha của bài Razor {#theory}

Trong kết quả của lệnh `tree`, tìm dòng có ID 1 rồi đọc cột thứ ba. Số 11 là mã trang cha. Tìm dòng có ID 11 và lặp lại cho đến 10, nơi cột cha ghi `root`. Bạn vừa lần theo đường đi từ một bài viết đến gốc của cây nội dung.

Hãy xem cây nội dung như một mục lục có nhiều cấp. Mỗi vị trí trong cây là một **node**, có mã riêng (`Id`), mã cha (`ParentId`) và thứ tự (`Order`). Trang gốc không có cha. Trong cùng một website, trang ở một vị trí có thể có bản tiếng Việt và bản tiếng Anh. Mã ngôn ngữ và vùng như `vi-VN` được gọi là **culture**.

Trong mẫu, `PageNode.Path` là đường dẫn để mở trang. Trong CMS, đường dẫn nội bộ trong cây (`NodeAliasPath`) và URL cho khách có thể khác nhau. Khi tạo liên kết, hãy xem địa chỉ CMS đã tạo cho trang và ngôn ngữ đó.

## Liên hệ với React và TypeScript {#comparison}

Tree dữ liệu tương tự cấu trúc menu nhiều cấp trong React. Một component có thể ẩn node khỏi menu dù page vẫn tồn tại. Quan hệ cha không suy từ số segment URL.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d30"}

Chạy tree. Vẽ 10 → 11 → 1 và ghi About có thứ tự 1, Articles thứ tự 2. Đọc dòng node 13 ẩn dưới parent 11. Nếu có sandbox, tạo Home/About/Articles trong Pages và đối chiếu cả URL public lẫn alias path.

## Áp dụng vào Corporate Website {#application}

M05 dùng quan hệ cha và thứ tự để M06 dựng navigation và breadcrumb. Site partner trong fixture được tách khỏi corporate.

## Thực hành {#exercises}

Từ `d30`, chạy `dotnet run --project m05/solution/Trace -- tree`. Tìm dòng kết thúc bằng `/vi-VN/articles/razor`. Đọc từng cột từ trái sang phải.

| Website | Mã trang | Mã cha | Thứ tự dưới cùng cha | Đường dẫn |
|---|---|---|---|---|
| corporate | 1 | 11 | 2 | `/vi-VN/articles/razor` |

Tìm tiếp hàng có mã 11, rồi mã 10. Dừng khi cột cha ghi `root`. Hai bài cùng tên Razor có mã 1 và 7, nên hãy nhìn cả đường dẫn. Lệnh `tree` chỉ in tiếng Việt của corporate. Để so website và ngôn ngữ khác, mở `m05/solution/Content/FixtureSource.cs` và đối chiếu `Vietnamese()`, `English()` cùng dòng `partner`.

::exercise{id="ex30-parents"}

::exercise{id="ex30-scope"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz30"}

## Debug và lỗi thường gặp {#debug}

Nếu node 13 xuất hiện trong menu, kiểm flag. Nếu link sai culture, kiểm scope dùng theo site nào và URL nào được map. Nếu breadcrumb mất root, đối chiếu ParentId chứ không cắt URL.

## Tổng kết và nguồn {#summary}

Node ID cho liên kết, parent cho đường dẫn trong cây, URL cho browser. Ghi cả ba trong bằng chứng.

[Working with pages](https://docs.kentico.com/13/managing-website-content/working-with-pages)
