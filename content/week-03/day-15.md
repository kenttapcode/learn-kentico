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
    "Theo dõi từ lúc mở trang chủ đến lúc nhận được HTML.",
    "Tìm nơi ArticleService loại bản nháp trước khi đưa danh sách vào giao diện."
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

## Từ trang chủ đến hai bài viết {#theory}

Khi bạn mở `http://localhost:5165/`, trình duyệt gửi một yêu cầu đọc trang (GET) đến đường dẫn `/`. Ứng dụng nhận yêu cầu và trả một phản hồi gồm mã trạng thái, thông tin về nội dung và phần HTML. Mã `200` ở đây cho biết trang đã được trả thành công.

| Theo thứ tự chạy | Việc xảy ra |
|---|---|
| `Program.cs` | Máy chủ web Kestrel nhận yêu cầu. Đoạn mã bao quanh việc xử lý (middleware) ghi mốc đầu. |
| `[HttpGet("/")]` | Cơ chế chọn đường dẫn (routing) chọn hàm `HomeController.Index`. Hàm xử lý yêu cầu trong controller gọi là **action**. |
| `PageAsync("", 1, 2, token)` | Lấy trang 1 với hai bài, không lọc theo từ khóa. Dịch vụ tuần trước đã bỏ bản nháp. |
| `return View(cards)` | Action cho MVC biết cần dùng giao diện nào và đưa dữ liệu gì vào đó. |
| `Views/Home/Index.cshtml` | Razor chạy trên máy chủ, dùng danh sách trong `Model` để tạo HTML. Sau đó middleware ghi mốc cuối. |

Để theo dõi đúng một lượt mở trang, tìm bốn dòng có cùng mã `TraceId` trong terminal. Một lần tải lại trang sẽ tạo mã khác.

## Liên hệ với React và TypeScript {#comparison}

React client có thể build DOM sau khi browser tải JS. Trong lab này, kiểm mục Network → Response và thấy danh sách đã nằm trong HTML do Razor tạo. React SSR cũng có thể cho HTML từ server, nhưng Razor là bước thực thi ViewResult trong pipeline MVC.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d15"}

Mở terminal ở `d15`. Chạy lệnh ở trên, rồi mở `http://localhost:5165`. Mở `m03/starter/Web/Program.cs` để tìm AddControllersWithViews, ba đăng ký DI và MapControllers. Đặt breakpoint ở action và dòng Logger trong Views/Home/Index.cshtml. Trong ArticleService.PageAsync, ghi input rỗng, page 1, size 2. Khi đến Razor, quan sát Model chứa hai card và ID 2 đã bị lọc.

## Áp dụng vào Corporate Website {#application}

Giữ terminal đang chạy. Trong trình duyệt mở công cụ phát triển bằng `F12`, chọn **Network**, tải lại trang rồi chọn dòng có địa chỉ `http://localhost:5165/`. Ở **Headers** tìm mã 200. Ở **Response** tìm Razor và Routing trong HTML. Nếu có thêm dòng yêu cầu biểu tượng trang, hãy bỏ qua dòng đó.

## Thực hành {#exercises}

Dùng `Ctrl+C` trong terminal để dừng web. Trong `m03/starter/Web/Controllers/HomeController.cs`, tìm `PageAsync`. Đối số thứ ba là số bài mỗi trang. Sau khi sửa, lưu tệp, chạy lại đúng lệnh của ví dụ và tải lại `/`. Kiểm tra cả HTML lẫn bốn dòng log. Dừng web trước khi chạy dự án khác cùng cổng.

::exercise{id="ex15-one-card"}

::exercise{id="ex15-trace"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz15"}

## Debug và lỗi thường gặp {#debug}

404 ở URL gốc thì xem cổng Kestrel, HttpGet và MapControllers. Lỗi không resolve ArticleService thì xem đăng ký IArticleRepository ở Program.cs. Lỗi “The view Index was not found” thì so tên action với vị trí file Views/Home/Index.cshtml. Nếu trace dừng ở mốc 2, xem service có exception trước khi giao model cho Razor.

## Tổng kết và nguồn {#summary}

Tự vẽ đường đi từ GET / đến text hiển thị. Ghi rõ lúc action trả ViewResult và lúc Razor chạy. Dùng DevTools để kiểm status, Content-Type và HTML.

[Overview of ASP.NET Core MVC](https://learn.microsoft.com/en-us/aspnet/core/mvc/overview?view=aspnetcore-10.0)
