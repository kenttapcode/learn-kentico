---
{
  "id": "d25",
  "weekId": "w04",
  "day": 25,
  "kind": "lesson",
  "title": "Configuration, middleware, filters và logging",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d24"
  ],
  "outcomes": [
    "Giải thích thứ tự middleware và action filter.",
    "Ghi timeline theo TraceId mà không đưa connection string vào log."
  ],
  "tags": [
    "Configuration",
    "Middleware",
    "Filters"
  ],
  "sampleIds": [
    "demo-d25"
  ],
  "exerciseIds": [
    "ex25-timeline",
    "ex25-filter"
  ],
  "quizId": "quiz25",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "ASP.NET Core middleware",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/middleware/?view=aspnetcore-10.0",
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

Khi trang chậm, developer cần biết thời gian nằm ở action hay lúc dựng response. Tạo log theo một request để lần ra lớp xử lý.

Ôn [ngày 24](#/lesson/d24). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Configuration gom nguồn cấu hình như JSON, environment variables và command line. ConnectionStrings__Corporate thành khóa `ConnectionStrings:Corporate`. Middleware bao quanh phần sau của pipeline bằng await next. Filter action bao quanh lời gọi action bên trong MVC. Order quan sát khi mở Home là request start → action before → Home → action after/ViewResult → Razor → request end. Log development gồm TraceId, tên mốc, status; giữ connection string ngoài source.

## Liên hệ với React và TypeScript {#comparison}

Express middleware cũng có next, còn action filter tập trung ở tầng MVC và nhận metadata action/model state. Một filter không nhìn thấy request chưa được routing hoặc static response ngoài MVC.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d25"}

Chạy Development theo README, mở Home và trích đúng TraceId. Đọc ActionTraceFilter.cs. Chuyển sang Production và xác nhận hai lớp trace dành cho Development dừng ghi. Kiểm log vẫn có thể cho biết status khi framework xử lý request.

## Áp dụng vào Corporate Website {#application}

Trong M04, thứ tự UseRouting, session, authentication, authorization và MapControllers làm rõ từng việc xảy ra trước endpoint.

## Thực hành {#exercises}

Ghi timeline một GET Home và một URL không có endpoint. So log hai trace theo ID, đối chiếu với tab Network.

Trong m04/solution/Web, theo dõi Program.cs trước và sau await next(context), sau đó ActionTraceFilter.cs quanh action. Ghi TraceIdentifier của từng GET để tránh trộn hai request.

::exercise{id="ex25-timeline"}

::exercise{id="ex25-filter"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz25"}

## Debug và lỗi thường gặp {#debug}

Nếu chỉ có request log, kiểm action có chạy và filter có được đăng ký cho môi trường hiện tại không. Nếu action log before/after xuất hiện trước Razor, đó là vì action đã trả result. Kiểm lượng log bằng marker, tránh in cấu hình để debug.

## Tổng kết và nguồn {#summary}

Middleware phạm vi pipeline; action filter phạm vi action. Lọc log một trace khi đọc và giữ secret trong biến môi trường.

[ASP.NET Core middleware](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/middleware/?view=aspnetcore-10.0)
