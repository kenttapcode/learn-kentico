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
    "Kiểm tra mã và tên bài vẫn nguyên khi thử đổi tên thành khoảng trắng.",
    "Phân biệt lỗi nhập liệu, thiếu mã kiểm tra biểu mẫu và lỗi máy chủ."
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

## Sau lần sửa sai, dữ liệu còn nguyên không? {#theory}

Tạo bài số 1 tên Razor rồi thử đổi thành hai dấu cách. Nhận đúng lỗi chỉ trả lời được một nửa câu hỏi. Hai dòng `Assert.AreEqual` còn kiểm tra xem tên cũ và mã bài có bị thay đổi trước khi lỗi xảy ra không. Đây là quy tắc đã gặp ở [ngày 4](#/lesson/d04?section=examples).

Để thử một quy tắc nhỏ (unit test), hãy tạo bài số 1, gọi `Rename("  ")` rồi kiểm tra tên cũ. Bạn có thể làm việc này ngay trong C# mà không cần web hay SQL.

Để thử cả luồng (integration test), hãy theo một lần gửi biểu mẫu qua đăng nhập, kiểm tra token, đọc dữ liệu, kiểm tra tên và ghi vào kho. Nếu yêu cầu bị trả về ngay ở bước token, bạn chưa biết quy tắc độ dài tên có đúng không. Hãy dùng biểu mẫu và cookie của cùng phiên để thử riêng lỗi nhập liệu.

## Liên hệ với React và TypeScript {#comparison}

Unit test gần kiểm một function TypeScript thuần có input/output nhỏ. HTTP integration test quan sát cả headers, cookies và status của app đang chạy, tương tự kiểm handler qua HTTP trong Node.

## Chạy và lần theo ví dụ {#examples}

Từ `d27`, chạy `dotnet test m04/solution/Checks`. Bộ kiểm tra này chạy trong bộ nhớ. Tìm `BlankTitleIsRejectedBeforeStateChanges` và đọc ba dòng `Assert` để xem điều gì phải đúng sau khi đổi tên thất bại.

::sample{id="demo-d27"}

## Áp dụng vào Corporate Website {#application}

M04 có test domain và test public/editor HTTP để lần đường request khi thay adapter ở tuần sau.

## Thực hành {#exercises}

Phần tiếp theo cần website và `CorporateMvcLab` như [ngày 23](#/lesson/d23?section=examples). Dùng tài khoản `editor` và một bản nháp riêng. Ghi tên trước khi thử, xem từng POST trong **Network** rồi mở lại trang sửa để kiểm tra tên thực tế.

Phân biệt phép thử trong trình duyệt với phép thử cần bộ kiểm tra HTTP riêng. Form bình thường tự gửi mã kiểm tra (token). Với ca thiếu token, bạn có thể đọc kết quả mẫu để giải thích. Khi chưa chạy ca đó, ghi “chưa thử”. Kiểm `/error` riêng trên bản lab chạy ở Production.

::exercise{id="ex27-domain"}

::exercise{id="ex27-form"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz27"}

## Debug và lỗi thường gặp {#debug}

Nếu test validation luôn 400, kiểm xem đã dùng form token và cookie của cùng phiên. Khi trang lỗi sai, kiểm môi trường và UseExceptionHandler ở đầu pipeline.

## Tổng kết và nguồn {#summary}

Giữ validation domain cho mọi caller, ModelState cho response form, token cho thao tác ghi, và response lỗi chung cho client.

[Prevent CSRF in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/security/anti-request-forgery?view=aspnetcore-10.0)
