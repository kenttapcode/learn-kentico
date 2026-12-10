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
    "Dự đoán endpoint từ mẫu route.",
    "Sinh link detail bằng route name và ID."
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

## Cơ chế cần nắm {#theory}

Endpoint routing dùng template và HTTP method. [Route("articles")] trên controller đặt prefix. `[HttpGet("{id:int:min(1)}")]` bổ sung một segment ID nguyên dương. Constraint loại URL không phù hợp ở bước chọn endpoint, nên action không chạy với chữ. Một ID hợp lệ về dạng vẫn có thể thiếu trong kho, khi đó 404 đến từ action.

## Liên hệ với React và TypeScript {#comparison}

Router của SPA chọn UI theo URL trong browser. Routing MVC thực hiện trên server. Tải URL trực tiếp kiểm được binding và status thực của HTTP.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d17"}

Thử /articles/abc, /articles/0, /articles/99 và /articles/1. Đặt breakpoint trong Detail. Hai URL đầu trượt constraint. ID 99 đến action rồi trả 404. Mở HTML của listing để xem href do route name article-detail sinh ra.

## Áp dụng vào Corporate Website {#application}

Đặt tên route cho link từ Home và Listing. Tập trung mẫu URL ở endpoint để đổi link nhất quán.

## Thực hành {#exercises}

Mở ZIP của đúng ngày. Từ thư mục có global.json, chạy `dotnet run --project m03/practice/Web -- --environment Development --urls http://localhost:5165`. Tất cả đường dẫn file dưới đây tính từ m03/practice/Web. Dừng bằng Ctrl+C rồi chạy lại sau khi sửa C#.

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
