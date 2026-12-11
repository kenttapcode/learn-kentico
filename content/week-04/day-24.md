---
{
  "id": "d24",
  "weekId": "w04",
  "day": 24,
  "kind": "lesson",
  "title": "Razor nâng cao, View Component và Tag Helper",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d23"
  ],
  "outcomes": [
    "Render category qua component có model riêng.",
    "Sinh rõ URL và form bằng Tag Helpers."
  ],
  "tags": [
    "Razor",
    "View Component",
    "Tag Helper"
  ],
  "sampleIds": [
    "demo-d24"
  ],
  "exerciseIds": [
    "ex24-counts",
    "ex24-tag"
  ],
  "quizId": "quiz24",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "View components",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/mvc/views/view-components?view=aspnetcore-10.0",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples",
    "files": [
      "data/create-lab-databases.sql",
      "m04/README.md",
      "m04/starter/README.md",
      "m04/sql/01-schema-seed.sql",
      "m04/sql/02-counts.sql",
      "m04/sql/03-editor-list.sql",
      "m02/solution/Domain/Article.cs",
      "m02/solution/Domain/ArticleStore.cs",
      "m02/solution/Domain/Domain.csproj",
      "m02/solution/Services/ArticleService.cs",
      "m02/solution/Services/IArticleRepository.cs",
      "m02/solution/Services/Services.csproj",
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
      "m03/solution/Web/Views/Articles/Edit.cshtml",
      "m04/solution/Checks/Checks.csproj",
      "m04/solution/Checks/DomainTests.cs",
      "m04/solution/Web/ActionTraceFilter.cs",
      "m04/solution/Web/Controllers/AccountController.cs",
      "m04/solution/Web/Controllers/ArticlesController.cs",
      "m04/solution/Web/Controllers/EditorController.cs",
      "m04/solution/Web/Controllers/HomeController.cs",
      "m04/solution/Web/CorporateMvc.csproj",
      "m04/solution/Web/Data/CorporateContext.cs",
      "m04/solution/Web/Data/EditorStore.cs",
      "m04/solution/Web/Data/Migrations/20261204093040_InitialLab.Designer.cs",
      "m04/solution/Web/Data/Migrations/20261204093040_InitialLab.cs",
      "m04/solution/Web/Data/Migrations/CorporateContextModelSnapshot.cs",
      "m04/solution/Web/Data/SqlArticleRepository.cs",
      "m04/solution/Web/Models.cs",
      "m04/solution/Web/Program.cs",
      "m04/solution/Web/ViewComponents/CategoriesViewComponent.cs",
      "m04/solution/Web/Views/Account/Index.cshtml",
      "m04/solution/Web/Views/Account/Login.cshtml",
      "m04/solution/Web/Views/Articles/Detail.cshtml",
      "m04/solution/Web/Views/Articles/Index.cshtml",
      "m04/solution/Web/Views/Editor/Create.cshtml",
      "m04/solution/Web/Views/Editor/Edit.cshtml",
      "m04/solution/Web/Views/Home/About.cshtml",
      "m04/solution/Web/Views/Home/Error.cshtml",
      "m04/solution/Web/Views/Home/Index.cshtml",
      "m04/solution/Web/Views/Shared/Components/Categories/Default.cshtml",
      "m04/solution/Web/Views/Shared/_ArticleCard.cshtml",
      "m04/solution/Web/Views/Shared/_Layout.cshtml",
      "m04/solution/Web/Views/_ViewImports.cshtml",
      "m04/solution/Web/Views/_ViewStart.cshtml"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Listing cần hiển thị ba nhóm cùng số bài public. Home vẫn dùng partial cho các card đã có dữ liệu.

Ôn [ngày 23](#/lesson/d23). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Partial nhận model đã chuẩn bị. View Component có lớp và InvokeAsync, dùng DI để đọc dữ liệu nếu vùng UI cần một nguồn riêng. Class chuẩn bị CategoryCount[], cshtml chỉ render số lượng. Tag Helpers đọc asp-action, asp-controller và asp-route để sinh URL dựa trên routing. Form Tag Helper cung cấp token cho form POST theo cấu hình.

## Liên hệ với React và TypeScript {#comparison}

Một component React có thể nhận props và render ở client hoặc server tùy nền tảng. View Component ở đây được MVC gọi trên server; browser chỉ thấy HTML của aside.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d24"}

Mở Listing với DB đã migrate. Đặt breakpoint ở InvokeAsync và so Model của Default.cshtml. Quan sát href card theo route detail. Mở source HTML form editor để xác nhận action và token được sinh đúng.

## Áp dụng vào Corporate Website {#application}

Category sidebar độc lập với Listing nhưng dùng cùng dữ liệu public. Khi chuyển backend sau này, giữ model của component và thay nguồn đọc.

## Thực hành {#exercises}

Chạy trên seed trước khi đổi dữ liệu. Kiểm cả nhóm 0 và link có ký tự được encode.

Mở ViewComponents/CategoriesViewComponent.cs trong m04/solution/Web rồi theo tên Categories tới Views/Shared/Components/Categories/Default.cshtml. Sau đó xem thuộc tính href đã render trong thẻ a của card.

::exercise{id="ex24-counts"}

::exercise{id="ex24-tag"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz24"}

## Debug và lỗi thường gặp {#debug}

Nếu View Component không tìm thấy view, kiểm tên Categories và đường dẫn Views/Shared/Components/Categories/Default.cshtml. Nếu HTML còn asp-action nguyên văn, kiểm _ViewImports.

## Tổng kết và nguồn {#summary}

Chọn partial khi có sẵn model, component khi cần orchestration dữ liệu riêng. Razor view hiển thị dữ liệu đã chuẩn bị.

[View components](https://learn.microsoft.com/en-us/aspnet/core/mvc/views/view-components?view=aspnetcore-10.0)
