---
{
  "id": "d23",
  "weekId": "w04",
  "day": 23,
  "kind": "lesson",
  "title": "EF Core, connection và CRUD",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d22"
  ],
  "outcomes": [
    "Tạo bảng và dữ liệu mẫu bằng bản cập nhật InitialLab trong CorporateMvcLab.",
    "Tạo một bản nháp, sửa tên, khởi động lại để đọc rồi xóa đúng bản đã tạo."
  ],
  "tags": [
    "EF Core",
    "Migration",
    "CRUD"
  ],
  "sampleIds": [
    "demo-d23"
  ],
  "exerciseIds": [
    "ex23-persist",
    "ex23-target"
  ],
  "quizId": "quiz23",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "EF Core migrations",
      "url": "https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/",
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

Kho RAM tuần 3 mất các chỉnh sửa khi restart. Tuần 4 giữ dữ liệu trong CorporateMvcLab.

Ôn [ngày 22](#/lesson/d22). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Lần theo một hàng từ SQL đến màn hình {#theory}

Theo mã bài 1 từ `db.Articles`. `Select` liệt kê các giá trị cần để tạo một `Article`. Đến `ToArrayAsync`, chương trình mới lấy dữ liệu. Phân biệt hai việc khi đọc ví dụ. `ReadAsync` lấy các hàng cho dịch vụ xử lý, còn lệnh `--show-query` in SQL của một truy vấn minh họa riêng trong `Program.cs`.

Một **migration** là bản mô tả những thay đổi cần áp dụng cho cơ sở dữ liệu. Bản `InitialLab` tạo các bảng và thêm dữ liệu ban đầu. Sau đó, ứng dụng làm việc với các bảng qua `DbContext`, đối tượng giúp đọc và theo dõi thay đổi cần ghi.

Khi chỉ đọc danh sách, `SqlArticleRepository` dùng `AsNoTracking()` vì không định sửa từng hàng vừa lấy. Sau `ToArrayAsync()`, dữ liệu đã ở trong bộ nhớ. Dịch vụ tuần 2 tiếp tục lọc và phân trang trên dữ liệu đó. Hãy đối chiếu với truy vấn riêng của lệnh `--show-query`, nơi điều kiện lọc và thứ tự được đưa vào SQL.

## Liên hệ với React và TypeScript {#comparison}

ORM vẫn truy cập DB qua query. Một object bạn tạo ở JS/C# chưa ghi gì vào DB. SaveChangesAsync là điểm commit các thay đổi tracked. ExecuteDeleteAsync gửi SQL cho truy vấn đã lọc và trả số hàng bị xóa.

## Chạy và lần theo ví dụ {#examples}

Trong `d23`, làm theo `m04/README.md` để đặt chuỗi kết nối và chạy `--migrate` trên `CorporateMvcLab` trước khi thử lệnh xem SQL.

::sample{id="demo-d23"}

Mở SSMS xem __EFMigrationsHistory, Categories, Articles. Mở các route như D21. Draft CRUD qua /editor/articles/new bằng tài khoản lab editor theo README. D26 giải thích chi tiết cookie và role đã cấu hình sẵn trong reference.

## Áp dụng vào Corporate Website {#application}

M04 dùng nguyên service của M02 trong Home và Listing. Adapter SQL là điểm nối từ database vào domain. Ở tuần 5, giữ contract khi thay nguồn bằng Kentico.

## Thực hành {#exercises}

1. Từ `d23`, dùng phần chạy MVC trong `m04/README.md` để chuẩn bị `CorporateMvcLab`. Giữ cùng cửa sổ PowerShell cho các lần chạy. Mở `http://localhost:5166/account/login` và đăng nhập bằng tài khoản `editor` của lab.
2. Trong SSMS chọn `CorporateMvcLab`, chạy `SELECT Id, Title FROM dbo.Articles WHERE Id IN (1, 4001);`. Ghi tên bài 1. Nếu 4001 đã có, chọn mã dương khác còn trống và thay 4001 trong các bước sau.
3. Mở `/editor/articles/new`, tạo bản nháp “Thử lưu” rồi đổi thành “Sau khi sửa”. Dừng web bằng `Ctrl+C`, chạy lại lệnh khởi động trong cùng cửa sổ. Mở `/editor/articles/4001/edit` và đăng nhập lại nếu cần. So tên trong biểu mẫu với tên trong SQL.
4. Bài tập thứ hai dùng chính bản nháp vừa tạo. Chỉ xóa bản đó rồi chạy lại câu SELECT trên. Bài 1 phải còn nguyên.

::exercise{id="ex23-persist"}

::exercise{id="ex23-target"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz23"}

## Debug và lỗi thường gặp {#debug}

Nếu lỗi DB không tìm thấy, kiểm DATABASE trong chuỗi env và lệnh tạo DB. Nếu có database nhưng thiếu bảng, kiểm bước --migrate. Nếu không thấy draft trên visitor listing, đọc ở editor hoặc SQL vì public filter loại nó.

## Tổng kết và nguồn {#summary}

Nhớ ba điểm ghi: Add và SaveChanges, tra hàng tracked rồi SaveChanges khi rename, ExecuteDeleteAsync với predicate ID. Ghi output trước/sau restart.

[EF Core migrations](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/)
