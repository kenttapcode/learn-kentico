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
    "Tìm các trường xuất phát từ định nghĩa loại trang trong CMS.",
    "Đổi tên một bài và kiểm tra khi nào tiêu đề SEO đổi theo."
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

## Khi tiêu đề SEO bị bỏ trống {#theory}

Giả sử bài mang tên Razor và ô tiêu đề cho công cụ tìm kiếm (SEO) để trống. Bạn đổi tên bài thành “Razor mới”. Trang chi tiết cần hiển thị tên mới ở cả hai nơi. Tìm dòng chọn giữa `article.Title` và `article.SeoTitle` rồi đoán điều gì xảy ra nếu đã nhập tiêu đề SEO riêng.

Khi định nghĩa loại trang đã có các trường, công cụ của CMS có thể sinh ra một lớp C# tương ứng (**generated class**). Ví dụ, thay vì tự nhớ tên trường mỗi khi đọc bài, bạn có thể dùng thuộc tính `Title` trên lớp đã sinh. Nếu đổi định nghĩa trường, hãy sinh lại lớp và rà những chỗ dùng nó.

Phần chọn tên thay thế khi `SeoTitle` trống nằm ở hàm chuyển dữ liệu (**mapper**) do bạn viết riêng. Nhờ vậy sinh lại lớp không làm mất quy tắc hiển thị. Trong bài chạy trên máy, `ArticleVersion` đóng vai trò dữ liệu đầu vào. Bạn cần máy có CMS để đối chiếu lớp được sinh thực tế.

## Liên hệ với React và TypeScript {#comparison}

Class sinh gần với type sinh từ OpenAPI. Tái sinh có thể ghi đè file. ViewModel riêng tránh để thay đổi field CMS lan tới layout và Razor.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d32"}

Chạy map. Mở mô hình FieldSpec rồi đọc ArticleMapper.ToDetail. Với sandbox mở Code ở Page Type, sinh class, kiểm Title là string và Rank có kiểu tương thích. Trong KenticoBridge, MapDetail cho thấy cách đọc TreeNode và map ra cùng DTO khi chưa có type tự sinh.

## Áp dụng vào Corporate Website {#application}

Từ M04 giữ ViewModel nhỏ. Mapper sở hữu fallback, controller chọn response, Razor render giá trị đã chuẩn bị.

## Thực hành {#exercises}

1. Trong `d32`, mở `m05/solution/Trace/Program.cs`, tìm `case "map"`. `row` là thông tin bài, `page` là vị trí của bài trong cây. **Cùng một mã** nối bài với đường dẫn của nó.
2. Chạy `dotnet run --project m05/solution/Trace -- map`. Cú pháp `row with { Title = "Razor mới" }` tạo bản sao. So `Before` của bản gốc với `After` và `SEO` của bản đã chuyển đổi. Tìm hai quy tắc chọn giá trị thay thế trong `m05/solution/Content/Models.cs`.
3. Để thử bài 3, thay phần giữa `case "map":` và `break;` bằng đoạn của bài tập thứ hai, giữ nguyên hai dòng bao ngoài. Chạy lại cùng lệnh. Dùng một bản sao tệp nếu muốn so hai phiên bản.

::exercise{id="ex32-rename"}

::exercise{id="ex32-override"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz32"}

## Debug và lỗi thường gặp {#debug}

Nếu báo trùng tên biến, kiểm tra xem bạn có giữ cả phần cũ lẫn phần mới trong `case "map"` không. Vòng lặp của nhánh `tree` đã dùng tên `node`, hãy dùng `page` cho biến đường dẫn trong nhánh `map`. Khi tiêu đề SEO sai, xem `SeoTitle` của bài gốc có thật sự trống không.

## Tổng kết và nguồn {#summary}

Mô hình CMS sinh dữ liệu, mapper chuẩn bị view. Kiểm cả title đổi khi không có SEO override lẫn trường hợp override giữ nguyên.

[Generating classes for Xperience objects](https://docs.kentico.com/13/developing-websites/generating-classes-for-xperience-objects)
