---
{
  "id": "d32",
  "weekId": "w05",
  "day": 32,
  "kind": "lesson",
  "title": "Content modeling và generated classes",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d31"
  ],
  "outcomes": [
    "Xác định field sinh từ page type.",
    "Đổi title ở source và thấy ViewModel phản ánh đúng."
  ],
  "tags": [
    "Generated class",
    "Mapper",
    "ViewModel"
  ],
  "sampleIds": [
    "demo-d32"
  ],
  "exerciseIds": [
    "ex32-rename",
    "ex32-override"
  ],
  "quizId": "quiz32",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Generating classes for Xperience objects",
      "url": "https://docs.kentico.com/13/developing-websites/generating-classes-for-xperience-objects",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples",
    "files": [
      "m02/solution/Domain/Article.cs",
      "m02/solution/Domain/ArticleStore.cs",
      "m02/solution/Domain/Domain.csproj",
      "m02/solution/Services/ArticleService.cs",
      "m02/solution/Services/IArticleRepository.cs",
      "m02/solution/Services/Services.csproj",
      "m05/solution/Content/Content.csproj",
      "m05/kentico/KenticoBridge.csproj",
      "m05/solution/Content/Models.cs",
      "m05/solution/Content/FixtureSource.cs",
      "m05/solution/Content/FixtureArticleRepository.cs",
      "m05/kentico/KenticoArticleRepository.cs",
      "m05/solution/Trace/Trace.csproj",
      "m05/solution/Trace/Program.cs",
      "m05/solution/Content/PageTypes.cs",
      "m05/starter/README.md",
      "m05/README.md",
      "m05/kentico/KenticoContentExamples.cs",
      "lab-notes/KX13.md"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Khi đổi field trong admin, developer cần cập nhật class sinh và giữ quy tắc render trong code tự viết.

Ôn [ngày 31](#/lesson/d31). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Generated class là lớp ánh xạ kiểu mạnh của page type, thường kế thừa TreeNode trong Xperience 13. Code generation căn cứ vào field code, data type và schema đang dùng. Giữ source sinh tách riêng, thêm mapper xử lý default, fallback và dữ liệu rỗng. Fixture ArticleVersion cung cấp contract dạng record cho mapper nhưng công cụ Kentico sinh class trên instance mới là bằng chứng về field code thực tế.

## Liên hệ với React và TypeScript {#comparison}

Class sinh gần với type sinh từ OpenAPI. Tái sinh có thể ghi đè file. ViewModel riêng tránh để thay đổi field CMS lan tới layout và Razor.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d32"}

Chạy map. Mở mô hình FieldSpec rồi đọc ArticleMapper.ToDetail. Với sandbox mở Code ở Page Type, sinh class, kiểm Title là string và Rank có kiểu tương thích. Trong KenticoBridge, MapDetail cho thấy cách đọc TreeNode và map ra cùng DTO khi chưa có type tự sinh.

## Áp dụng vào Corporate Website {#application}

Từ M04 giữ ViewModel nhỏ. Mapper sở hữu fallback, controller chọn response, Razor render giá trị đã chuẩn bị.

## Thực hành {#exercises}

Thử copy record bằng with rồi xem Title, SEO title và summary. Cuối buổi tạo test assertion thay cho chỉ nhìn màn hình.

Trong nhánh map của m05/solution/Trace/Program.cs, row with { Title = ... } tạo bản sao record với một field mới. So row.Title với kết quả sau ToDetail. Tiếp tục với ID 3 đã có SEO title riêng.

::exercise{id="ex32-rename"}

::exercise{id="ex32-override"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz32"}

## Debug và lỗi thường gặp {#debug}

Nếu title đổi mà SEO không đổi, kiểm seo override có chủ đích hay mapper bỏ qua title. Nếu compiler thiếu property trong generated code, tái sinh từ đúng hướng dẫn thay vì sửa trực tiếp.

## Tổng kết và nguồn {#summary}

Mô hình CMS sinh dữ liệu, mapper chuẩn bị view. Kiểm cả title đổi khi không có SEO override lẫn trường hợp override giữ nguyên.

[Generating classes for Xperience objects](https://docs.kentico.com/13/developing-websites/generating-classes-for-xperience-objects)
