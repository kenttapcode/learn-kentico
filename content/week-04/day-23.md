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
    "Dùng InitialLab tạo schema và seed ở CorporateMvcLab.",
    "Tạo, sửa, đọc sau restart và xóa đúng một draft."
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

## Cơ chế cần nắm {#theory}

DbContext quản lý mô hình và theo dõi entity dùng để ghi. Migration mô tả thay đổi schema theo phiên bản. SqlArticleRepository đọc bằng AsNoTracking và map hàng SQL sang Article. ArticleService M02 tiếp tục gọi contract cũ. Với luồng hiện tại, ToArrayAsync truy vấn SQL rồi service lọc và phân trang collection. Lệnh show-query riêng minh họa IQueryable dịch filter/order ở provider.

## Liên hệ với React và TypeScript {#comparison}

ORM vẫn truy cập DB qua query. Một object bạn tạo ở JS/C# chưa ghi gì vào DB. SaveChangesAsync là điểm commit các thay đổi tracked. ExecuteDeleteAsync gửi SQL cho truy vấn đã lọc và trả số hàng bị xóa.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d23"}

Làm theo README để đặt chuỗi kết nối trong biến môi trường và chạy --migrate. Mở SSMS xem __EFMigrationsHistory, Categories, Articles. Mở các route như D21. Draft CRUD qua /editor/articles/new bằng tài khoản lab editor theo README. D26 giải thích chi tiết cookie và role đã cấu hình sẵn trong reference.

## Áp dụng vào Corporate Website {#application}

M04 dùng nguyên service của M02 trong Home và Listing. Adapter SQL là điểm nối từ database vào domain. Ở tuần 5, giữ contract khi thay nguồn bằng Kentico.

## Thực hành {#exercises}

Dùng một ID chưa có, ví dụ 4001. Không sửa seed để có thể so kết quả ngẫu nhiên qua nhiều lần học.

Chọn CorporateMvcLab trong SSMS. Sau migration có các ID 1, 2, 3. Ghi title của ID 1 làm đối chứng. Với draft mới 4001, ghi title sau create, sau edit, sau restart, rồi kiểm xóa. Lệnh khởi động và biến môi trường ở m04/README.md.

::exercise{id="ex23-persist"}

::exercise{id="ex23-target"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz23"}

## Debug và lỗi thường gặp {#debug}

Nếu lỗi DB không tìm thấy, kiểm DATABASE trong chuỗi env và lệnh tạo DB. Nếu có database nhưng thiếu bảng, kiểm bước --migrate. Nếu không thấy draft trên visitor listing, đọc ở editor hoặc SQL vì public filter loại nó.

## Tổng kết và nguồn {#summary}

Nhớ ba điểm ghi: Add và SaveChanges, tra hàng tracked rồi SaveChanges khi rename, ExecuteDeleteAsync với predicate ID. Ghi output trước/sau restart.

[EF Core migrations](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/)
