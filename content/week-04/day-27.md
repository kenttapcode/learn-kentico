---
{
  "id": "d27",
  "weekId": "w04",
  "day": 27,
  "kind": "lesson",
  "title": "Unit test, validation, security và xử lý lỗi",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d26"
  ],
  "outcomes": [
    "Kiểm title whitespace không đổi trạng thái.",
    "Kiểm form HTTP, token và trang lỗi Production."
  ],
  "tags": [
    "Testing",
    "Validation",
    "Antiforgery"
  ],
  "sampleIds": [
    "demo-d27"
  ],
  "exerciseIds": [
    "ex27-domain",
    "ex27-form"
  ],
  "quizId": "quiz27",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Prevent CSRF in ASP.NET Core",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/security/anti-request-forgery?view=aspnetcore-10.0",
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

Một refactor có thể làm validation bị bỏ qua ở một caller mới. Cần kiểm domain riêng và đường đi đủ qua HTTP.

Ôn [ngày 26](#/lesson/d26). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Unit test gọi Article.Rename trực tiếp và quan sát title sau exception. Integration test đi qua routing, auth, antiforgery, binding, action và DB. Token form xác thực cặp token/cookie cùng phiên cho thao tác ghi. Kiểm validation bằng request có token để chắc chắn đi đến ModelState. Exception handler Production dựng trang lỗi chung và giữ status 500.

## Liên hệ với React và TypeScript {#comparison}

Unit test gần kiểm một function TypeScript thuần có input/output nhỏ. HTTP integration test quan sát cả headers, cookies và status của app đang chạy, tương tự kiểm handler qua HTTP trong Node.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d27"}

Chạy dotnet test từ ZIP đã giải nén. Mở form hợp lệ trong browser, thử chuỗi title quá dài. Dùng thiếu token trong môi trường test local để kiểm POST bị từ chối trước khi ghi. Đối chiếu title trước và sau mỗi ca. Chạy Production và kiểm /error status 500, body không lộ stack.

## Áp dụng vào Corporate Website {#application}

M04 có test domain và test public/editor HTTP để lần đường request khi thay adapter ở tuần sau.

## Thực hành {#exercises}

Ghi riêng ca kiểm token, ca ModelState và ca thành công. Vì các lớp kiểm khác nhau, cùng lỗi HTTP chưa đủ chứng minh nguyên nhân.

Bắt đầu ở m04/solution/Checks cho quy tắc domain. Trong bài form, ghi riêng status của POST và giá trị lưu sau GET. Dùng cùng ID đối chứng khi kiểm input sai.

::exercise{id="ex27-domain"}

::exercise{id="ex27-form"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz27"}

## Debug và lỗi thường gặp {#debug}

Nếu test validation luôn 400, kiểm xem đã dùng form token và cookie của cùng phiên. Khi trang lỗi sai, kiểm môi trường và UseExceptionHandler ở đầu pipeline.

## Tổng kết và nguồn {#summary}

Giữ validation domain cho mọi caller, ModelState cho response form, token cho thao tác ghi, và response lỗi chung cho client.

[Prevent CSRF in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/security/anti-request-forgery?view=aspnetcore-10.0)
