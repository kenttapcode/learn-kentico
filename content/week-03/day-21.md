---
{
  "id": "d21",
  "weekId": "w03",
  "day": 21,
  "kind": "review",
  "title": "Ôn luồng MVC",
  "minutes": 90,
  "level": "intermediate",
  "prereqIds": [
    "d20"
  ],
  "outcomes": [
    "Theo request từ endpoint qua binding, controller, service và view.",
    "Nộp bằng chứng HTTP 200/404, validation và redirect."
  ],
  "tags": [
    "Ôn tuần",
    "MVC",
    "M03"
  ],
  "sampleIds": [],
  "exerciseIds": [],
  "quizId": "quiz21",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Integration tests",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0",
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

Ticket QA báo detail ID thiếu đang mở một trang rỗng, form sai lại làm mất nội dung nhập. Hãy tái hiện trên bản bạn đã làm, kiểm binding và chọn response.

Ôn [ngày 20](#/lesson/d20). Dành 10 phút tái hiện, 40 phút sửa và kiểm, 15 phút ghi bằng chứng, 15 phút quiz và 10 phút đối chiếu reference.

## Chạy và lần theo ví dụ {#examples}

Dùng m03/README.md để chạy bản làm việc. Ghi status của bốn trang, hai 404 từ hai nguyên nhân khác nhau và chuỗi POST sai/POST đúng. Với mỗi lỗi, đặt breakpoint tại nơi có thể phân biệt được nguyên nhân.

## Áp dụng vào Corporate Website {#application}

Bàn giao M03 cho M04. Giữ ArticleService và layout, thay repository. Ghi một sơ đồ request từ URL đến HTML có vị trí kiểm ModelState.

## Thực hành {#exercises}

Với kho RAM vừa khởi động, dùng ID 3 thay cho ID 1. Đổi title thành Bản thử MVC, refresh trang chi tiết và kiểm lại bài ID 1 vẫn giữ tên Razor.

Trước khi mở reference, thử /articles/abc, /articles/99 và form Title 121 ký tự. Sửa nếu kết quả sai. Sau đó chạy solution với cùng seed. Nộp transcript status, URL redirect và title cuối.

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz21"}

## Debug và lỗi thường gặp {#debug}

Khi hai URL cùng 404, kiểm breakpoint Detail để biết routing hay lookup trả 404. Khi thấy 400 từ form, xem antiforgery và network cookies trước khi quy về Required.

## Tổng kết và nguồn {#summary}

Checklist D21 gồm bốn trang 200, route lỗi, ID thiếu, filter rỗng, validation giữ giá trị và PRG. Đối chiếu m03/solution/Web.

[Integration tests](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0)
