---
{
  "id": "d19",
  "weekId": "w03",
  "day": 19,
  "kind": "lesson",
  "title": "Razor, layout và partial view",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d18"
  ],
  "outcomes": [
    "Dùng chung layout cho Home, About và Listing.",
    "Giữ heading khi list rỗng và tái dùng card."
  ],
  "tags": [
    "Razor",
    "Partial",
    "Layout"
  ],
  "sampleIds": [
    "demo-d19"
  ],
  "exerciseIds": [
    "ex19-layout",
    "ex19-empty"
  ],
  "quizId": "quiz19",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Layout in ASP.NET Core",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/mvc/views/layout?view=aspnetcore-10.0",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples",
    "files": [
      "m03/README.md",
      "m02/solution/Domain/Article.cs",
      "m02/solution/Domain/ArticleStore.cs",
      "m02/solution/Domain/Domain.csproj",
      "m02/solution/Services/ArticleService.cs",
      "m02/solution/Services/IArticleRepository.cs",
      "m02/solution/Services/Services.csproj",
      "m03/starter/Web/CorporateMvc.csproj",
      "m03/starter/Web/Program.cs",
      "m03/starter/Web/Controllers/HomeController.cs",
      "m03/starter/Web/Views/_ViewImports.cshtml",
      "m03/starter/Web/Views/Home/Index.cshtml",
      "m03/solution/Web/CorporateMvc.csproj",
      "m03/solution/Web/Program.cs",
      "m03/solution/Web/Controllers/HomeController.cs",
      "m03/solution/Web/Views/_ViewImports.cshtml",
      "m03/solution/Web/Views/Home/Index.cshtml",
      "m03/solution/Web/WebArticleStore.cs",
      "m03/solution/Web/Models.cs",
      "m03/solution/Web/Controllers/ArticlesController.cs",
      "m03/solution/Web/Views/_ViewStart.cshtml",
      "m03/solution/Web/Views/Shared/_Layout.cshtml",
      "m03/solution/Web/Views/Shared/_ArticleCard.cshtml",
      "m03/solution/Web/Views/Home/About.cshtml",
      "m03/solution/Web/Views/Articles/Index.cshtml",
      "m03/solution/Web/Views/Articles/Detail.cshtml",
      "m03/solution/Web/Views/Articles/Edit.cshtml"
    ],
    "practice": {
      "from": "m03/solution/Web",
      "to": "m03/practice/Web",
      "replacements": {
        "Views/Shared/_Layout.cshtml": null,
        "Views/_ViewStart.cshtml": "m03/practice-source/d19/Views/_ViewStart.cshtml",
        "Views/Shared/_ArticleCard.cshtml": null,
        "Views/Articles/Index.cshtml": "m03/practice-source/d19/Views/Articles/Index.cshtml"
      }
    }
  }
}
---

## Mục tiêu buổi học {#overview}

Khi thay điều hướng công ty, cả ba trang cần nhận cùng thay đổi. Partial card giúp Home và Listing chia sẻ markup.

Ôn [ngày 18](#/lesson/d18). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

View strongly typed khai báo @model, truy cập Model bằng kiểu đã cho. _ViewStart chọn layout trước khi chạy view chính. Layout gọi RenderBody để chèn phần riêng của trang. Partial nhận model nhỏ và render một phần HTML. Truy vấn thuộc controller/service, nên cùng một partial có thể dùng với bất kỳ nguồn card nào.

## Liên hệ với React và TypeScript {#comparison}

Partial khá gần một component presentational nhận props. Razor chạy trên server theo request và xuất HTML. Nó không giữ state trình duyệt như component React.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d19"}

Mở _ViewStart, _Layout và _ArticleCard. Từ Home và Listing, theo biến card vào partial. Đổi q thành chuỗi không có kết quả, kiểm tra heading vẫn hiện vì nó nằm ngoài nhánh if.

## Áp dụng vào Corporate Website {#application}

View của M03 thống nhất layout với site công ty. D24 thêm category component khi phần giao diện thực sự cần đọc dữ liệu.

## Thực hành {#exercises}

Mở ZIP của đúng ngày. Từ thư mục có global.json, chạy `dotnet run --project m03/practice/Web -- --environment Development --urls http://localhost:5165`. Tất cả đường dẫn file dưới đây tính từ m03/practice/Web. Dừng bằng Ctrl+C rồi chạy lại sau khi sửa C#.

Tạo Views/Shared/_Layout.cshtml và đổi Views/_ViewStart.cshtml để Home và About nhận cùng thanh điều hướng. Với listing, tạo Views/Shared/_ArticleCard.cshtml và sửa Views/Articles/Index.cshtml. Kiểm /, /about, /articles và /articles?q=xxy.

::exercise{id="ex19-layout"}

::exercise{id="ex19-empty"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz19"}

## Debug và lỗi thường gặp {#debug}

Nếu partial báo model sai kiểu, kiểm @model trong file và biểu thức model truyền vào. Nếu /about thiếu menu, xem _ViewStart thuộc đúng cây Views. Nếu HTML mất heading khi rỗng, đưa h1 ra ngoài if.

## Tổng kết và nguồn {#summary}

Layout dùng cho khung chung, view cho page, partial cho mảnh markup. Kiểm mỗi trang chỉ có một heading h1.

[Layout in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/mvc/views/layout?view=aspnetcore-10.0)
