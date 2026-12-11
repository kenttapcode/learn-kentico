---
{
  "id": "d26",
  "weekId": "w04",
  "day": 26,
  "kind": "lesson",
  "title": "Authentication, authorization, cookie và session",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d25"
  ],
  "outcomes": [
    "Đối chiếu kết quả cho guest, reader và editor.",
    "Phân biệt role claim với bộ đếm session."
  ],
  "tags": [
    "Authentication",
    "Authorization",
    "Cookie"
  ],
  "sampleIds": [
    "demo-d26"
  ],
  "exerciseIds": [
    "ex26-roles",
    "ex26-session"
  ],
  "quizId": "quiz26",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Cookie authentication",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/cookie?view=aspnetcore-10.0",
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

Visitor đọc bài public. Chỉ editor được vào các action tạo, sửa và xóa. Reader đã đăng nhập vẫn chỉ có quyền đọc.

Ôn [ngày 25](#/lesson/d25). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Authentication dựng ClaimsPrincipal từ auth cookie. Authorization áp dụng metadata Authorize/Roles trên endpoint. Guest được challenge và redirect tới trang login. Reader được forbid và cookie handler chuyển tới trang denied. Editor có role tương ứng nên action thực thi. Session giữ trạng thái ngắn hạn ở server cùng một cookie định danh; lab dùng nó đếm lượt mở /account. Quyền đến từ role claim.

## Liên hệ với React và TypeScript {#comparison}

React có thể ẩn nút theo vai trò, nhưng sửa UI client không áp dụng quyền cho request. MVC kiểm role ở server trước khi gọi action. Cookie gửi theo request sau khi đăng nhập.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d26"}

Làm tuần tự trong các browser profile riêng hoặc đăng xuất giữa lần thử. Đặt mật khẩu lab trong env theo README. Dùng /account/login với reader, editor. Mở cùng URL edit rồi ghi status và redirect. Refresh /account và xem bộ đếm tăng khi role giữ nguyên.

## Áp dụng vào Corporate Website {#application}

M04 bảo vệ cả GET form, POST create, edit và delete ở controller editor. Route public Articles vẫn cho khách đọc.

## Thực hành {#exercises}

Ghi một bảng ba vai trò và URL cuối. Với editor, tạo draft thử rồi chỉ sửa draft đó.

Khởi động m04/solution/Web theo README, mở /account và trang sửa draft. Cho mỗi vai trò một phiên cookie riêng. Ghi URL cuối, màn hình nhìn thấy và tên draft sau lần thử.

::exercise{id="ex26-roles"}

::exercise{id="ex26-session"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz26"}

## Debug và lỗi thường gặp {#debug}

Nếu mọi tài khoản đều bị yêu cầu login, kiểm cookie đã phát và thứ tự UseAuthentication/UseAuthorization. Nếu Reader vào được form, kiểm Authorize ở controller và role thật trong claim. Nếu bộ đếm mất khi restart, xem session cache demo dùng RAM.

## Tổng kết và nguồn {#summary}

Authentication xác định danh tính, authorization kiểm quyền. Auth cookie chứa principal đã bảo vệ. Session cung cấp trạng thái ngắn hạn.

[Cookie authentication](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/cookie?view=aspnetcore-10.0)
