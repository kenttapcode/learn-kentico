---
{
  "id": "d17",
  "weekId": "w03",
  "day": 17,
  "kind": "lesson",
  "title": "Routing, attribute và route parameters",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d16"
  ],
  "outcomes": [
    "Nhìn một URL và dự đoán hàm nào sẽ xử lý nó.",
    "Tạo liên kết tới trang chi tiết từ tên đường dẫn và mã bài."
  ],
  "tags": [
    "Routing",
    "HTTP",
    "Tag Helper"
  ],
  "sampleIds": [
    "demo-d17"
  ],
  "exerciseIds": [
    "ex17-constraint",
    "ex17-link"
  ],
  "quizId": "quiz17",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Routing to controller actions",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/mvc/controllers/routing?view=aspnetcore-10.0",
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
        "Controllers/ArticlesController.cs": "m03/practice-source/d17/Controllers/ArticlesController.cs",
        "Views/Shared/_ArticleCard.cshtml": "m03/practice-source/d17/Views/Shared/_ArticleCard.cshtml"
      }
    }
  }
}
---

## Mục tiêu buổi học {#overview}

Visitor chia sẻ /articles/1. Server phải mở được URL này khi browser tải trực tiếp.

Ôn [ngày 16](#/lesson/d16). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Hai lý do cùng dẫn đến 404 {#theory}

Đặt cạnh nhau `/articles/abc` và `/articles/99`. Cả hai đều báo 404. Chỉ URL thứ hai đi vào hàm `Detail`. Muốn biết vì sao, hãy tách `{id:int:min(1)}` thành ba phần. Tên tham số là `id`, kiểu phải là số nguyên và số nhỏ nhất cho phép là 1.

Khi chọn hàm để chạy, MVC xem cả cách gửi yêu cầu (`GET` hay `POST`) lẫn mẫu đường dẫn. Với `GET /articles/1`, phần `articles` khớp với `[Route("articles")]`. Phần còn lại được so với mẫu viết trên hàm `Detail`.

Điều kiện ngay trong mẫu đường dẫn gọi là **route constraint**. Nó giúp xác định hàm có thể nhận yêu cầu. Việc tìm xem bài đó có tồn tại hay không diễn ra sau, bên trong hàm. Vì thế hai địa chỉ cùng báo 404 có thể dừng ở hai bước khác nhau.

## Liên hệ với React và TypeScript {#comparison}

Router của SPA chọn UI theo URL trong browser. Routing MVC thực hiện trên server. Tải URL trực tiếp kiểm được binding và status thực của HTTP.

## Chạy và lần theo ví dụ {#examples}

Trong `d17`, chạy bản mẫu bằng `dotnet run --project m03/solution/Web -- --environment Development --urls http://localhost:5165`. Giữ cửa sổ này mở, rồi dùng trình duyệt hoặc terminal thứ hai để thử yêu cầu bên dưới.

::sample{id="demo-d17"}

Thử /articles/abc, /articles/0, /articles/99 và /articles/1. Đặt breakpoint trong Detail. Hai URL đầu trượt constraint. ID 99 đến action rồi trả 404. Mở HTML của listing để xem href do route name article-detail sinh ra.

## Áp dụng vào Corporate Website {#application}

Trong `Program.cs`, `MapControllers()` đưa các đường dẫn khai báo trong controller vào ứng dụng. Ghép phần `articles` của controller với `{id:int:min(1)}` của `Detail`. `int` yêu cầu số nguyên, `min(1)` yêu cầu ít nhất 1.

| URL | Có chạy vào `Detail` sau khi sửa? | Kết quả |
|---|---|---|
| `/articles/abc` hoặc `/articles/0` | Không khớp mẫu | 404 |
| `/articles/99` | Có, nhưng tìm không ra bài | 404 |
| `/articles/1` | Có, tìm thấy Razor | 200 |

Trong thẻ liên kết, `asp-route` chọn đường dẫn theo tên `article-detail`, còn `asp-route-id` đưa mã vào chỗ `{id}`. Mở HTML trả về của `/articles` và kiểm tra liên kết của Razor có `href="/articles/1"`.

## Thực hành {#exercises}

Dừng web ví dụ bằng Ctrl+C. Từ `d17`, chạy `dotnet run --project m03/practice/Web -- --environment Development --urls http://localhost:5165`. Tất cả đường dẫn file dưới đây tính từ m03/practice/Web. Dừng bằng Ctrl+C rồi chạy lại sau khi sửa C#.

Trong Controllers/ArticlesController.cs sửa template của Detail. Sau đó mở Views/Shared/_ArticleCard.cshtml, sửa thẻ a để sinh link theo tên route. Kiểm /articles/abc, /articles/0 và href khi mở /articles.

::exercise{id="ex17-constraint"}

::exercise{id="ex17-link"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz17"}

## Debug và lỗi thường gặp {#debug}

Nếu link ra href rỗng, so tên route và asp-route-id. Nếu 404 dù ID có trong seed, xem cấu hình routing trước và kiểm status ở Network.

## Tổng kết và nguồn {#summary}

Mẫu route quyết định URL nào đến action. Route value đi vào tham số id. Kiểm breakpoint để phân biệt hai đường dẫn tới 404.

[Routing to controller actions](https://learn.microsoft.com/en-us/aspnet/core/mvc/controllers/routing?view=aspnetcore-10.0)
