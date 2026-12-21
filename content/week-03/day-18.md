---
{
  "id": "d18",
  "weekId": "w03",
  "day": 18,
  "kind": "lesson",
  "title": "Model, ViewModel, DTO và model binding",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d17"
  ],
  "outcomes": [
    "Đọc từ khóa và số trang từ URL, nhận ra số trang không hợp lệ.",
    "Hiển thị lại từ khóa trong ô tìm kiếm cùng danh sách kết quả."
  ],
  "tags": [
    "Model Binding",
    "ViewModel",
    "DTO"
  ],
  "sampleIds": [
    "demo-d18"
  ],
  "exerciseIds": [
    "ex18-bind",
    "ex18-card"
  ],
  "quizId": "quiz18",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Model binding",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/mvc/models/model-binding?view=aspnetcore-10.0",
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
        "Models.cs": "m03/practice-source/d18/Models.cs",
        "Controllers/ArticlesController.cs": "m03/practice-source/d18/Controllers/ArticlesController.cs",
        "Views/Articles/Index.cshtml": "m03/practice-source/d18/Views/Articles/Index.cshtml"
      }
    }
  }
}
---

## Mục tiêu buổi học {#overview}

Visitor gõ từ khóa hoặc dùng link gửi từ người khác. Listing cần đọc cùng bộ lọc trên cả desktop và mobile.

Ôn [ngày 17](#/lesson/d17). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Từ chuỗi trên URL đến biến trong C# {#theory}

Mở `/articles?q=raz&page=1`. MVC đưa `raz` vào `input.Q` và đổi chuỗi `1` thành số trong `input.Page`. Đổi `1` thành `abc` và nhớ lại [bài chuyển kiểu](#/lesson/d02?section=examples). Nếu không đổi được thành số thì cần dừng trước khi tìm bài.

MVC đọc chữ trong URL và gán cho các thuộc tính của `ListingInput`. Bước này gọi là **model binding**. Sau đó MVC kiểm tra các quy tắc như từ khóa dài tối đa 120 ký tự, số trang từ 1 đến 100. Đây là bước **validation**.

`ModelState` ghi lại các lỗi của cả hai bước. Nếu hợp lệ, `Index` gọi dịch vụ tìm bài rồi tạo `ListingViewModel` gồm danh sách kết quả, từ khóa và số trang. Nhờ vậy, khi nhận được kết quả người đọc vẫn thấy mình vừa tìm gì.

## Liên hệ với React và TypeScript {#comparison}

Trong React thường đọc URLSearchParams rồi tự parse number. ASP.NET Core đã làm phần chuyển kiểu nhưng controller vẫn phải quyết định response khi input sai. Kiểu C# trong chữ ký chưa bảo đảm input HTTP hợp lệ.

## Chạy và lần theo ví dụ {#examples}

Trong `d18`, chạy bản mẫu bằng `dotnet run --project m03/solution/Web -- --environment Development --urls http://localhost:5165`. Giữ cửa sổ này mở, rồi dùng trình duyệt hoặc terminal thứ hai để thử yêu cầu bên dưới.

::sample{id="demo-d18"}

Trong Index quan sát input.Q và input.Page. Thử không có q, q=raz và q=foo. Với page=abc, nhìn ModelState trước khi gọi service. Xem file Index.cshtml và xác nhận view chỉ đọc ListingViewModel.

## Áp dụng vào Corporate Website {#application}

Trong `Index`, `[FromQuery]` yêu cầu đọc phần sau dấu `?` của URL. Thử `/articles?page=abc` để thấy lỗi đổi kiểu và `/articles?page=0` để thấy lỗi ngoài khoảng cho phép. Cả hai đều phải cho 400 trước khi gọi `PageAsync`.

Với `/articles?q=%20raz%20`, `%20` là khoảng trắng. `input.Q?.Trim()` bỏ khoảng trắng hai đầu nếu có chuỗi. `?? ""` dùng chuỗi rỗng khi thiếu `q`. Đưa giá trị đã chuẩn hóa vào cả truy vấn lẫn ô tìm kiếm. Kết quả là một bài Razor và ô tìm kiếm vẫn hiện `raz`.

## Thực hành {#exercises}

Hai bài cùng sửa một hàm. Ở bài đầu, thay `Index` cũ bằng bản nhận `ListingInput`. Ở bài sau, chỉnh tiếp **chính hàm đó** và cập nhật view. Giữ một action `Index` duy nhất.

Dừng web ví dụ bằng Ctrl+C. Từ `d18`, chạy `dotnet run --project m03/practice/Web -- --environment Development --urls http://localhost:5165`. Tất cả đường dẫn file dưới đây tính từ m03/practice/Web. Dừng bằng Ctrl+C rồi chạy lại sau khi sửa C#.

Models.cs có các kiểu xuất ra view. Thêm ListingInput cạnh chúng. Trong Controllers/ArticlesController.cs thay chữ ký và thân Index. Trong Views/Articles/Index.cshtml gắn lại giá trị ô q. Kiểm /articles?q=raz&page=1 và /articles?page=abc.

::exercise{id="ex18-bind"}

::exercise{id="ex18-card"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz18"}

## Debug và lỗi thường gặp {#debug}

Nếu q không biến đổi kết quả, so name trường với property và URL. Nếu page=0 lọt đến Skip, xem Range và nhánh ModelState. Nếu Razor đọc repository, chuyển lookup về service hoặc controller.

## Tổng kết và nguồn {#summary}

HTTP input → InputModel → service → ViewModel → Razor. Ghi ví dụ q rỗng, q=RAZ và page sai.

[Model binding](https://learn.microsoft.com/en-us/aspnet/core/mvc/models/model-binding?view=aspnetcore-10.0)
