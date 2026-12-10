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
    "Thêm About và Detail, chọn rõ 200 hoặc 404.",
    "Giữ ViewModel tách khỏi Article."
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

## Cơ chế cần nắm {#theory}

Controller nhóm các action liên quan. Một action xử lý HTTP request chọn IActionResult. ViewResult render khi có dữ liệu, NotFoundResult trả 404. Controller giữ trách nhiệm chuyển kết quả domain thành trạng thái HTTP. Detail chỉ lộ các field mà view cần. Truy vấn bằng seed thử cả ID draft và ID thiếu để quy tắc public có bằng chứng.

## Liên hệ với React và TypeScript {#comparison}

Với Express bạn thường gọi res.status hoặc res.render trong handler. MVC thường trả một object kết quả để framework thực thi sau action.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d16"}

Giữ tiến trình D15 hoặc mở solution như m03/README.md. Mở GET /, /about, /articles và /articles/1. Đặt breakpoint trước return ở Detail rồi đổi sang ID 2 và 99 để thấy hai lần lookup không có mẫu public.

## Áp dụng vào Corporate Website {#application}

Home gọi Service. Listing cũng gọi Service để giữ thứ tự M02. Detail dùng lookup một ID qua repository của lab rồi map ArticleViewModel.

## Thực hành {#exercises}

Mở ZIP của đúng ngày. Từ thư mục có global.json, chạy `dotnet run --project m03/practice/Web -- --environment Development --urls http://localhost:5165`. Tất cả đường dẫn file dưới đây tính từ m03/practice/Web. Dừng bằng Ctrl+C rồi chạy lại sau khi sửa C#.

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
