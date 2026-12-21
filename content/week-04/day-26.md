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
    "So kết quả mở trang sửa bài khi chưa đăng nhập, khi là người đọc và khi là biên tập viên.",
    "Giải thích vì sao số lần mở trang tài khoản không làm thay đổi quyền sửa bài."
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

## Đã đăng nhập có được phép sửa bài? {#theory}

Cùng mở đường dẫn sửa bài số 1 bằng ba phiên riêng. Khách cần đăng nhập. Người có vai trò Reader đã đăng nhập nhưng thiếu quyền sửa. Người có vai trò Editor mới xem được biểu mẫu. Tìm dòng `[Authorize(Roles = "Editor")]` để thấy quy tắc áp dụng cho cả lớp.

Hãy tách ba câu hỏi mà ứng dụng cần trả lời.

- **Bạn là ai?** Khi đăng nhập thành công, trình duyệt giữ một cookie xác thực. Từ đó ứng dụng nhận ra tài khoản trong các lần mở trang sau. Bước này gọi là xác thực (authentication).
- **Bạn được phép làm gì?** Trang sửa yêu cầu vai trò `Editor`. Ứng dụng đối chiếu vai trò đã ghi khi đăng nhập (role claim) với yêu cầu này. Đây là phân quyền (authorization). Khách được mời đăng nhập, còn `reader` được đưa tới trang từ chối quyền.
- **Bạn đã mở trang bao nhiêu lần?** Phiên làm việc (session) giữ bộ đếm trên máy chủ. Mở `/account` làm tăng số này, còn vai trò của tài khoản vẫn giữ nguyên.

## Liên hệ với React và TypeScript {#comparison}

React có thể ẩn nút theo vai trò, nhưng sửa UI client không áp dụng quyền cho request. MVC kiểm role ở server trước khi gọi action. Cookie gửi theo request sau khi đăng nhập.

## Chạy và lần theo ví dụ {#examples}

Từ `d26`, chạy website theo `m04/README.md` với cơ sở dữ liệu `CorporateMvcLab` đã chuẩn bị ở [ngày 23](#/lesson/d23?section=examples).

::sample{id="demo-d26"}

Làm tuần tự trong các browser profile riêng hoặc đăng xuất giữa lần thử. Đặt mật khẩu lab trong env theo README. Dùng /account/login với reader, editor. Mở cùng URL edit rồi ghi status và redirect. Refresh /account và xem bộ đếm tăng khi role giữ nguyên.

## Áp dụng vào Corporate Website {#application}

M04 bảo vệ cả GET form, POST create, edit và delete ở controller editor. Route public Articles vẫn cho khách đọc.

## Thực hành {#exercises}

Tạo trước một bản nháp thử bằng `editor` tại `/editor/articles/new`. Chọn mã còn trống, chẳng hạn 4001, và ghi lại URL sửa. Bản nháp của [ngày 23](#/lesson/d23?section=exercises) có thể đã bị xóa. Nếu dùng mã không tồn tại, ngay cả editor cũng gặp 404.

Đăng xuất. Lần lượt thử cùng URL khi chưa đăng nhập, khi đăng nhập `reader` và khi đăng nhập `editor`. Đăng xuất giữa các lượt. Sau khi đăng nhập, ứng dụng tự mở `/account`. Ghi số đếm ngay lúc đó, tải lại đúng một lần rồi mới mở lại URL sửa. Sau khi kiểm tra quyền, chỉ xóa bản nháp mình vừa tạo.

::exercise{id="ex26-roles"}

::exercise{id="ex26-session"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz26"}

## Debug và lỗi thường gặp {#debug}

Nếu mọi tài khoản đều bị yêu cầu login, kiểm cookie đã phát và thứ tự UseAuthentication/UseAuthorization. Nếu Reader vào được form, kiểm Authorize ở controller và role thật trong claim. Nếu bộ đếm mất khi restart, xem session cache demo dùng RAM.

## Tổng kết và nguồn {#summary}

Authentication xác định danh tính, authorization kiểm quyền. Auth cookie chứa principal đã bảo vệ. Session cung cấp trạng thái ngắn hạn.

[Cookie authentication](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/cookie?view=aspnetcore-10.0)
