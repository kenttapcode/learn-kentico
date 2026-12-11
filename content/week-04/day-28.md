---
{
  "id": "d28",
  "weekId": "w04",
  "day": 28,
  "kind": "review",
  "title": "Ôn database và MVC",
  "minutes": 90,
  "level": "intermediate",
  "prereqIds": [
    "d27"
  ],
  "outcomes": [
    "Dựng lại hai database lab bằng script và migration.",
    "Nộp bằng chứng CRUD sau restart, quyền truy cập và tình huống lỗi."
  ],
  "tags": [
    "Ôn tuần",
    "SQL Server",
    "M04"
  ],
  "sampleIds": [],
  "exerciseIds": [],
  "quizId": "quiz28",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "EF Core SQL Server provider",
      "url": "https://learn.microsoft.com/en-us/ef/core/providers/sql-server/",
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

Ticket bàn giao yêu cầu người khác tự dựng môi trường SQL, chạy web và giải thích một request đi tới DB. Dùng dữ liệu lab mới, đọc README trước khi mở solution.

Ôn [ngày 27](#/lesson/d27). Dành 10 phút tái hiện, 40 phút sửa và kiểm, 15 phút ghi bằng chứng, 15 phút quiz và 10 phút đối chiếu reference.

## Cơ chế cần nắm {#theory}

Viết sơ đồ GET Articles đi qua routing, controller, ArticleService và SqlArticleRepository rồi Razor. Đánh dấu ToArrayAsync gây thực thi SQL. Vẽ một POST editor từ auth tới antiforgery, validation, ghi và redirect.

## Chạy và lần theo ví dụ {#examples}

Làm D22 trên CorporateSqlLab và D23 trên CorporateMvcLab. Ghi lịch sử migration và số dòng seed. Chạy solution, tạo draft, sửa, restart, đọc lại và xóa draft. Đối chiếu bài seed vẫn còn.

## Áp dụng vào Corporate Website {#application}

M04 bàn giao ArticleService, ViewModel, seed và súc tích nơi adapter đọc dữ liệu cho M05. Chuẩn bị trước thông tin installer, license và phiên bản Xperience 13 nếu có.

## Thực hành {#exercises}

Trên database lab, chọn một ID trống khác 4001 và đặt title riêng. Ghi kết quả trước sửa, sau restart và sau khi xóa draft; kiểm lại ID seed 1 trong cùng database.

Chạy lại bảng ba vai trò, form thiếu token, form sai và GET public. Nộp transcript lệnh, URL, status, số ID và output category.

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz28"}

## Debug và lỗi thường gặp {#debug}

Nếu seed lệch, xác định đang đọc database nào và kiểm migration history. Nếu thấy 302, đối chiếu Location để biết redirect sau lưu hay yêu cầu login.

## Tổng kết và nguồn {#summary}

Checklist gồm database tách riêng, rollback trạng thái lab bằng cách xóa đúng draft tự tạo, luồng editor và public, và log Production phù hợp. Kèm quiz và ghi cả kết quả quan sát.

[EF Core SQL Server provider](https://learn.microsoft.com/en-us/ef/core/providers/sql-server/)
