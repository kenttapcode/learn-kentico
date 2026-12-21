---
{
  "id": "d38",
  "weekId": "w06",
  "day": 38,
  "kind": "lesson",
  "title": "Mapping, service, controller và Razor",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d37"
  ],
  "outcomes": [
    "Chọn tiêu đề và mô tả thay thế khi chưa nhập thông tin SEO.",
    "Trả 404 nếu không tìm thấy bài hoặc đường dẫn tương ứng."
  ],
  "tags": [
    "Mapping",
    "SEO",
    "ViewModel"
  ],
  "sampleIds": [
    "demo-d38"
  ],
  "exerciseIds": [
    "ex38-seo",
    "ex38-missing"
  ],
  "quizId": "quiz38",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Editing metadata of pages",
      "url": "https://docs.kentico.com/13/managing-website-content/working-with-pages/editing-metadata-of-pages",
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
      "lab-notes/KX13.md",
      "m06/solution/Core/ContentFeatures.csproj",
      "m06/solution/Core/PublicationCache.cs",
      "m06/solution/Core/ContentFeatures.cs",
      "m06/solution/Web/CorporateContent.csproj",
      "m06/solution/Web/Program.cs",
      "m06/solution/Web/Models.cs",
      "m06/solution/Web/Controllers/ContentController.cs",
      "m06/solution/Web/Views/_ViewImports.cshtml",
      "m06/solution/Web/Views/_ViewStart.cshtml",
      "m06/solution/Web/Views/Shared/_Layout.cshtml",
      "m06/solution/Web/Views/Content/Home.cshtml",
      "m06/solution/Web/Views/Content/About.cshtml",
      "m06/solution/Web/Views/Content/Index.cshtml",
      "m06/solution/Web/Views/Content/Detail.cshtml",
      "m06/starter/README.md",
      "m06/README.md",
      "m06/solution/Checks/Checks.csproj",
      "m06/solution/Checks/ContentTests.cs",
      "m06/solution/Web/Views/Content/Info.cshtml"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Visitor mở permalink tới Razor. Trang phải có heading, metadata và nội dung kể cả khi editor chưa nhập SEO title hoặc ảnh.

Ôn [ngày 37](#/lesson/d37). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Vì sao một trang có hai tiêu đề? {#theory}

Mở bài Razor, so dòng chữ lớn trên trang với tên trên thẻ trình duyệt. Chúng có thể giống nhau vì trường SEO trống. Mở tiếp bài Routing để kiểm tra trường hợp có tiêu đề SEO riêng. Tìm giá trị được chọn khi chuyển dữ liệu trang sang đối tượng dùng để hiển thị.

Hãy tìm nơi đầu tiên dữ liệu đổi hình dạng. Đoạn kết nối với CMS (adapter) đọc trường trên `TreeNode`. Hàm chuyển đổi (mapper) chọn giá trị đưa lên giao diện. Controller quyết định trả trang hay báo 404. Cuối cùng, Razor đặt dữ liệu vào HTML.

Trong mẫu, nếu `SeoTitle` trống thì lấy `Title`. Nếu `SeoDescription` trống thì lấy `Summary`. Đó là hai giá trị thay thế (**fallback**) độc lập. Một bài có thể có tiêu đề SEO riêng nhưng vẫn dùng phần tóm tắt làm mô tả.

## Liên hệ với React và TypeScript {#comparison}

Component chỉ nên nhận props trình bày. Razor nhận DetailPage chứa article, breadcrumb và related; DbContext hoặc IPageRetriever ở bên ngoài view.

## Chạy và lần theo ví dụ {#examples}

Để thử các đường dẫn trong ví dụ, chạy `dotnet run --project m06/solution/Web -- --urls http://127.0.0.1:5167` từ `d38`. Mở đường dẫn sau `http://127.0.0.1:5167`. Lệnh build bên dưới chỉ kiểm tra mã tích hợp Kentico. Dùng terminal khác để chạy lệnh đó.

::sample{id="demo-d38"}

Mở /vi-VN/articles/razor và xem Response HTML để đọc title và meta description. So /vi-VN/articles/routing có SeoTitle riêng. Kiểm một slug thiếu trả 404. Field Body được render như text trong fixture; hướng dẫn render rich text thật cần quyết định nguồn và quy tắc xử lý nội dung trước khi dùng field HTML.

## Áp dụng vào Corporate Website {#application}

Chi tiết bài tái sử dụng ViewModel riêng dựa trên mạch MVC M03. Khi đổi source, layout và Razor vẫn đọc cùng DTO.

## Thực hành {#exercises}

Mở `/vi-VN/articles/razor` rồi `/vi-VN/articles/routing`. Trong **Elements**, tìm `h1` của nội dung, `title` trong `head` và `meta` có `name="description"`. Đọc giá trị `content` của thẻ này. So với thuộc tính `Summary` trong dữ liệu mẫu.

Tiếp theo mở `/vi-VN/articles/missing`. Tìm `Detail` trong `m06/solution/Web/Controllers/ContentController.cs`. Nếu không tìm thấy dữ liệu, ứng dụng cần trả 404 trước khi đưa dữ liệu vào `Views/Content/Detail.cshtml`.

::exercise{id="ex38-seo"}

::exercise{id="ex38-missing"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz38"}

## Debug và lỗi thường gặp {#debug}

Nếu description trắng, kiểm fallback Summary. Nếu source trả record nhưng route thiếu, so mapping path qua PageUrlRetriever. Nếu title xuất hiện đồng thời hai giá trị, kiểm layout đọc ViewData.

## Tổng kết và nguồn {#summary}

DTO đủ để render SEO, ảnh và body. Người dùng nhận 404 khi page không có tại scope đã chọn.

[Editing metadata of pages](https://docs.kentico.com/13/managing-website-content/working-with-pages/editing-metadata-of-pages)
