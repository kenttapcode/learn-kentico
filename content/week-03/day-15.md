---
{
  "id": "d15",
  "weekId": "w03",
  "day": 15,
  "kind": "lesson",
  "title": "MVC và HTTP request lifecycle",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d14"
  ],
  "outcomes": [
    "Lần theo GET / từ routing tới HTML do Razor tạo.",
    "Dùng nguyên ArticleService M02 và xác định vì sao Home chỉ có bài public."
  ],
  "tags": [
    "ASP.NET Core MVC",
    "HTTP",
    "Razor"
  ],
  "sampleIds": [
    "demo-d15"
  ],
  "exerciseIds": [
    "ex15-one-card",
    "ex15-trace"
  ],
  "quizId": "quiz15",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Overview of ASP.NET Core MVC",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/mvc/overview?view=aspnetcore-10.0",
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
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Một visitor gõ URL gốc để xem bài nổi bật. Home phải trả HTML hoàn chỉnh với hai bài public từ M02. Lab chạy ASP.NET Core MVC .NET 10 riêng trên localhost.

Ôn [ngày 14](#/lesson/d14). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

GET / vào Kestrel, rồi qua middleware. Routing xác định endpoint HomeController.Index từ HttpGet. MVC tạo controller bằng DI, gán CancellationToken của request và gọi action. Action chờ ArticleService lọc, sắp và chiếu ArticleCard. View(cards) tạo ViewResult. MVC thực thi kết quả, tìm Views/Home/Index.cshtml và chạy Razor trên server. Middleware tiếp tục sau next khi response đi ra.

Đọc sơ đồ theo lượt: URL → middleware → endpoint → controller → service → ViewResult → Razor → HTML. Controller quyết định dữ liệu, view quyết định cách trình bày. M02 sở hữu quy tắc Published và thứ tự, nên CLI và Home cùng lấy kết quả từ một chỗ.

## Liên hệ với React và TypeScript {#comparison}

React client có thể build DOM sau khi browser tải JS. Trong lab này, kiểm mục Network → Response và thấy danh sách đã nằm trong HTML do Razor tạo. React SSR cũng có thể cho HTML từ server, nhưng Razor là bước thực thi ViewResult trong pipeline MVC.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d15"}

Tải ZIP, giải nén và mở terminal cạnh global.json. Chạy lệnh ở trên, rồi mở `localhost:5165`. Mở Program.cs để tìm AddControllersWithViews, ba đăng ký DI và MapControllers. Đặt breakpoint ở action và dòng Logger trong Views/Home/Index.cshtml. Trong ArticleService.PageAsync, ghi input rỗng, page 1, size 2. Khi đến Razor, quan sát Model chứa hai card và ID 2 đã bị lọc.

## Áp dụng vào Corporate Website {#application}

Home là entry point của M03. Nó tham chiếu project Services của M02. Khi thêm Listing và Detail ở D16, giữ đường đọc public sau service/repository và tạo view riêng theo từng action.

## Thực hành {#exercises}

Dùng starter cho cả hai bài. Giữ lại một bản chưa sửa để so transcript. Dừng ứng dụng trước khi chạy solution dùng cùng cổng.

::exercise{id="ex15-one-card"}

::exercise{id="ex15-trace"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz15"}

## Debug và lỗi thường gặp {#debug}

404 ở URL gốc thì xem cổng Kestrel, HttpGet và MapControllers. Lỗi không resolve ArticleService thì xem đăng ký IArticleRepository ở Program.cs. Lỗi “The view Index was not found” thì so tên action với vị trí file Views/Home/Index.cshtml. Nếu trace dừng ở mốc 2, xem service có exception trước khi giao model cho Razor.

## Tổng kết và nguồn {#summary}

Tự vẽ đường đi từ GET / đến text hiển thị. Ghi rõ lúc action trả ViewResult và lúc Razor chạy. Dùng DevTools để kiểm status, Content-Type và HTML.

[Overview of ASP.NET Core MVC](https://learn.microsoft.com/en-us/aspnet/core/mvc/overview?view=aspnetcore-10.0)
