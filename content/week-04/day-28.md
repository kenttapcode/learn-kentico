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
    "Dựng lại hai cơ sở dữ liệu thử và giải thích mỗi cơ sở dùng cho việc gì.",
    "Kiểm tra quyền truy cập và dữ liệu còn lại sau khi khởi động lại web."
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

Một đồng đội vừa nhận dự án cần biết phải mở cơ sở dữ liệu nào, chạy web ra sao và kiểm tra bài vừa sửa còn sau khi khởi động lại hay không. Hãy thử làm lại từ `m04/README.md` rồi ghi các bước để người đó làm theo.

Ôn [ngày 27](#/lesson/d27). Dành 10 phút tái hiện, 40 phút sửa và kiểm, 15 phút ghi bằng chứng, 15 phút quiz và 10 phút đối chiếu bản mẫu.

## Cơ chế cần nắm {#theory}

Viết sơ đồ GET Articles đi qua routing, controller, ArticleService và SqlArticleRepository rồi Razor. Đánh dấu ToArrayAsync gây thực thi SQL. Vẽ một POST editor từ auth tới antiforgery, validation, ghi và redirect.

## Chạy và lần theo ví dụ {#examples}

Từ `d28`, đọc `m04/README.md`. Kiểm tên cơ sở dữ liệu bằng `SELECT DB_NAME();` trước khi đối chiếu.

| Nơi kiểm | Việc cần thấy |
|---|---|
| `CorporateSqlLab` | `m04/sql/02-counts.sql` cho Web 2, CMS 0, News 0 với dữ liệu gốc. |
| `CorporateMvcLab` | Sau `--migrate`, có lịch sử trong `__EFMigrationsHistory` và ba bài gốc. |
| Terminal | `dotnet test m04/solution/Checks` kiểm quy tắc tên bài và cách gọi dịch vụ. |
| `http://localhost:5166/articles` | Khi chạy web theo README, danh sách công khai có Razor và Routing. |

## Áp dụng vào Corporate Website {#application}

Để người tiếp theo có thể chạy lại, ghi tên hai cơ sở dữ liệu, lệnh khởi động, URL và kết quả từng lần thử. Bỏ mật khẩu và chuỗi kết nối khỏi bản ghi. Trong sơ đồ đọc bài, khoanh `SqlArticleRepository.ReadAsync`. Sang tuần 5, ta sẽ so cách lấy dữ liệu này với cách đọc nội dung từ CMS.

## Thực hành {#exercises}

1. Dùng `editor` tạo một bản nháp có mã chưa dùng. Ghi lại mã, tên và URL sửa. Đăng xuất rồi thử URL đó với ba vai trò như [ngày 26](#/lesson/d26?section=exercises).
2. Dùng `editor` thử tên sai, kiểm tên cũ còn nguyên. Sau đó lưu tên hợp lệ. Ghi riêng kết quả gửi biểu mẫu và lượt mở lại. Với các ca cần bộ kiểm tra HTTP ở [ngày 27](#/lesson/d27?section=exercises), ghi riêng ca đã chạy và ca chỉ đọc kết quả mẫu.
3. Dừng và mở lại web trong cùng cửa sổ, kiểm tra tên mới còn sau khi khởi động. Bản nháp phải vắng mặt ở trang công khai. Chỉ xóa bản nháp vừa tạo rồi xác nhận tên của bài 1 chưa đổi.

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz28"}

## Debug và lỗi thường gặp {#debug}

Nếu seed lệch, xác định đang đọc database nào và kiểm migration history. Nếu thấy 302, đối chiếu Location để biết redirect sau lưu hay yêu cầu login.

## Tổng kết và nguồn {#summary}

Checklist gồm database tách riêng, rollback trạng thái lab bằng cách xóa đúng draft tự tạo, luồng editor và public, và log Production phù hợp. Kèm quiz và ghi cả kết quả quan sát.

[EF Core SQL Server provider](https://learn.microsoft.com/en-us/ef/core/providers/sql-server/)
