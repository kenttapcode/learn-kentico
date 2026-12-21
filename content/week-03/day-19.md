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
    "Dùng chung khung trang cho trang chủ, giới thiệu và danh sách bài.",
    "Dùng lại giao diện của từng bài và giữ tiêu đề trang khi danh sách rỗng."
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

## Một thẻ bài viết được tạo ở đâu? {#theory}

Tìm dòng có chữ “Razor” trong HTML trả về. Số 1 nằm trong `data-id` và địa chỉ liên kết, còn chữ “Razor” nằm giữa hai thẻ `a`. Chúng lần lượt đến từ `Model.Id` và `Model.Title` của cùng một bài. Trang chủ và trang danh sách có thể dùng lại đoạn HTML này.

Hãy đọc dòng `@model ArticleCard` ở đầu tệp như một ghi chú cho người viết giao diện. Tệp này cần dữ liệu của một thẻ bài viết. Ở các dòng dưới, `@Model.Title` lấy tên từ thẻ cụ thể được truyền vào. Chú ý chữ `m` nhỏ khi khai báo kiểu và `M` lớn khi đọc giá trị.

Trong Razor, **layout** là khung dùng chung quanh nội dung trang, còn **partial** là một phần giao diện nhỏ có thể gọi nhiều lần. Controller chuẩn bị sẵn danh sách. Mỗi lượt lặp truyền một bài cho partial nên phần giao diện này có thể dùng lại ở trang chủ.

## Liên hệ với React và TypeScript {#comparison}

Partial khá gần một component presentational nhận props. Razor chạy trên server theo request và xuất HTML. Nó không giữ state trình duyệt như component React.

## Chạy và lần theo ví dụ {#examples}

Trong `d19`, chạy bản mẫu bằng `dotnet run --project m03/solution/Web -- --environment Development --urls http://localhost:5165`. Giữ cửa sổ này mở, rồi dùng trình duyệt hoặc terminal thứ hai để thử yêu cầu bên dưới.

::sample{id="demo-d19"}

Mở _ViewStart, _Layout và _ArticleCard. Từ Home và Listing, theo biến card vào partial. Đổi q thành chuỗi không có kết quả, kiểm tra heading vẫn hiện vì nó nằm ngoài nhánh if.

## Áp dụng vào Corporate Website {#application}

Hãy ghép từng phần vào trang `/articles?q=raz`. `_ViewStart.cshtml` chọn `_Layout.cshtml` làm khung dùng chung. Khi gặp `@RenderBody()`, khung đặt nội dung riêng của `Index.cshtml` vào đó. Trong danh sách, mỗi lần gọi partial `_ArticleCard` chỉ truyền **một bài** cho `@model ArticleCard`.

Đổi sang `/articles?q=zzz`. Không có bài nào nên vòng lặp không chạy. Nếu thanh điều hướng mất, kiểm tra layout. Nếu tiêu đề trang mất, kiểm tra xem bạn có đặt nó nhầm bên trong vòng lặp hay không.

## Thực hành {#exercises}

Dừng web ví dụ bằng Ctrl+C. Từ `d19`, chạy `dotnet run --project m03/practice/Web -- --environment Development --urls http://localhost:5165`. Tất cả đường dẫn file dưới đây tính từ m03/practice/Web. Dừng bằng Ctrl+C rồi chạy lại sau khi sửa C#.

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
