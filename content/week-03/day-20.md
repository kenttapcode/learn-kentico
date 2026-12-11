---
{
  "id": "d20",
  "weekId": "w03",
  "day": 20,
  "kind": "lesson",
  "title": "GET, POST, validation và redirect",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d19"
  ],
  "outcomes": [
    "Giữ input và hiển thị lỗi khi POST sai.",
    "Áp dụng Post/Redirect/Get cho lần lưu đúng."
  ],
  "tags": [
    "Form",
    "ModelState",
    "PRG"
  ],
  "sampleIds": [
    "demo-d20"
  ],
  "exerciseIds": [
    "ex20-invalid",
    "ex20-prg"
  ],
  "quizId": "quiz20",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Model validation",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/mvc/models/validation?view=aspnetcore-10.0",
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
        "Models.cs": "m03/practice-source/d20/Models.cs",
        "Controllers/ArticlesController.cs": "m03/practice-source/d20/Controllers/ArticlesController.cs"
      }
    }
  }
}
---

## Mục tiêu buổi học {#overview}

Editor sửa tiêu đề rồi refresh. Một lần refresh sau lưu không được gửi lại thao tác ghi.

Ôn [ngày 19](#/lesson/d19). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

GET edit chỉ dựng form. POST bind form fields thành EditTitle và kiểm Required, StringLength. Với lỗi, trả lại cùng view. Tag Helper đọc attempted value trong ModelState nên trường đã nhập vẫn thấy. Với input đúng, gọi Rename rồi redirect tới detail để browser thực hiện GET tiếp. Form có token và global filter xác minh token với method ghi.

## Liên hệ với React và TypeScript {#comparison}

Form React thường giữ field trong state component. Với MVC, một POST sai có thể gửi lại cả HTML với dữ liệu bind và lỗi. PRG đưa URL browser tới trang GET sau một lần ghi.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d20"}

Trong browser mở form, nhập rỗng rồi nhập một chuỗi dài hơn 120 ký tự để thấy lỗi và attempted value. Tiếp theo đổi thành Razor mới. Đọc tab Network, giữ log để thấy POST 302 rồi GET 200. Refresh và kiểm chỉ GET.

## Áp dụng vào Corporate Website {#application}

Bài này dùng kho RAM và flow editor cục bộ. D26 thêm quyền Editor khi chuyển sang database lab. D27 kiểm cả POST bằng integration test.

## Thực hành {#exercises}

Mở ZIP của đúng ngày. Từ thư mục có global.json, chạy `dotnet run --project m03/practice/Web -- --environment Development --urls http://localhost:5165`. Tất cả đường dẫn file dưới đây tính từ m03/practice/Web. Dừng bằng Ctrl+C rồi chạy lại sau khi sửa C#.

Trong Models.cs thêm ràng buộc cho EditTitle.Title. Trong Controllers/ArticlesController.cs sửa action Edit có HttpPost. Form Views/Articles/Edit.cshtml đã có token và vùng lỗi. Mở /articles/1/edit, thử rỗng, 121 ký tự và tên hợp lệ.

::exercise{id="ex20-invalid"}

::exercise{id="ex20-prg"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz20"}

## Debug và lỗi thường gặp {#debug}

Nếu trang sau lưu vẫn là URL edit, xem nhánh return đang View hay Redirect. Nếu POST trả 400 ngay cả input hợp lệ, xem form token và cookie cùng một phiên. Nếu mất input trong ca sai, xem return View(input) và asp-for.

## Tổng kết và nguồn {#summary}

GET dựng dữ liệu, POST xử lý submitted input, validation kiểm trước ghi. Redirect sau thành công giúp refresh chỉ đọc.

[Model validation](https://learn.microsoft.com/en-us/aspnet/core/mvc/models/validation?view=aspnetcore-10.0)
