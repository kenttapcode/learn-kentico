---
{
  "id": "d16",
  "weekId": "w03",
  "day": 16,
  "kind": "lesson",
  "title": "Controller, action và IActionResult",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d15"
  ],
  "outcomes": [
    "Thêm trang giới thiệu và trả đúng trang chi tiết khi tìm được bài.",
    "Chọn dữ liệu cần hiển thị và trả 404 khi bài chưa đăng hoặc không tồn tại."
  ],
  "tags": [
    "Controller",
    "IActionResult",
    "HTTP"
  ],
  "sampleIds": [
    "demo-d16"
  ],
  "exerciseIds": [
    "ex16-about",
    "ex16-missing"
  ],
  "quizId": "quiz16",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Controller actions",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/mvc/controllers/actions?view=aspnetcore-10.0",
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
        "Controllers/HomeController.cs": "m03/practice-source/d16/Controllers/HomeController.cs",
        "Views/Home/About.cshtml": null,
        "Controllers/ArticlesController.cs": "m03/practice-source/d16/Controllers/ArticlesController.cs"
      }
    }
  }
}
---

## Mục tiêu buổi học {#overview}

Website có trang Home rồi. Visitor cần About, Listing và trang chi tiết có URL trực tiếp.

Ôn [ngày 15](#/lesson/d15). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Khi nào trả trang, khi nào trả 404? {#theory}

Với `/articles/1`, hàm `FindAsync` tìm thấy bài Razor. Với `/articles/99`, hàm trả `null`. Trong dòng `điều kiện ? A : B`, nếu điều kiện đúng ta chọn A, nếu sai ta chọn B. Vì vậy `article is null` dẫn đến `NotFound()` khi thiếu bài và `View(...)` khi có bài.

Một **controller** nhóm các hàm xử lý yêu cầu có liên quan. Trong `ArticlesController`, `Index` xử lý trang danh sách còn `Detail` xử lý từng bài. Mỗi hàm như vậy gọi là một **action**.

Đọc kiểu trả về `IActionResult` là “kết quả MVC sẽ gửi cho người dùng”. Có bài thì `View(...)` yêu cầu MVC tạo HTML. Không tìm thấy thì `NotFound()` trả mã 404. Trước khi gọi `View`, controller đưa riêng mã và tên vào `ArticleViewModel`. Nhờ vậy bạn có thể biết giao diện cần những gì chỉ bằng cách đọc lớp này.

## Liên hệ với React và TypeScript {#comparison}

Với Express bạn thường gọi res.status hoặc res.render trong handler. MVC thường trả một object kết quả để framework thực thi sau action.

## Chạy và lần theo ví dụ {#examples}

Trong `d16`, chạy bản mẫu bằng `dotnet run --project m03/solution/Web -- --environment Development --urls http://localhost:5165`. Giữ cửa sổ này mở, rồi dùng trình duyệt hoặc terminal thứ hai để thử yêu cầu bên dưới.

::sample{id="demo-d16"}

Mở GET /, /about, /articles và /articles/1. Đặt breakpoint trước return ở Detail rồi đổi sang ID 2 và 99 để thấy hai lần lookup không có mẫu public.

## Áp dụng vào Corporate Website {#application}

Trong bản thực hành, `/about` chưa có hàm xử lý. Khi thêm `About()` trả `View()`, MVC dùng tên controller và action để tìm `Views/Home/About.cshtml`. Hãy lưu phần C# vào lớp `HomeController`, phần HTML vào tệp `.cshtml` mới.

`/articles/1` lại có sẵn hàm `Detail` nhưng đang trả `NotFound()` cho mọi mã. Thay dòng đó bằng bước tìm bài. `FindAsync` đã kiểm tra cả mã lẫn trạng thái đã đăng. Kết quả có bài thì đưa mã và tên vào `ArticleViewModel`. Nếu là bản nháp 2 hoặc mã 99 không tồn tại thì trả 404.

## Thực hành {#exercises}

Dừng web ví dụ bằng Ctrl+C. Từ `d16`, chạy `dotnet run --project m03/practice/Web -- --environment Development --urls http://localhost:5165`. Tất cả đường dẫn file dưới đây tính từ m03/practice/Web. Dừng bằng Ctrl+C rồi chạy lại sau khi sửa C#.

Trong Controllers/HomeController.cs, thêm action About. Tạo Views/Home/About.cshtml. Sang Controllers/ArticlesController.cs, sửa phần trả về của Detail. Helper FindAsync, model và view Detail đã có. Kiểm /about, /articles/1, /articles/2 và /articles/99.

::exercise{id="ex16-about"}

::exercise{id="ex16-missing"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz16"}

## Debug và lỗi thường gặp {#debug}

Nếu detail thiếu lại trả 200 rỗng, xem enum status từ curl và nhánh controller. Nếu hiện draft, kiểm cả Published và Id ở lookup. Nếu view không tìm thấy, xem tên Detail.cshtml.

## Tổng kết và nguồn {#summary}

Ghi tên action và status cho các URL. Giải thích khác biệt giữa ghi nhận resource không tồn tại và listing chạy thành công nhưng rỗng.

[Controller actions](https://learn.microsoft.com/en-us/aspnet/core/mvc/controllers/actions?view=aspnetcore-10.0)
