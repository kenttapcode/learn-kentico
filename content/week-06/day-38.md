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
    "Dựng Detail với title/description fallback.",
    "Xác định phản hồi khi article hoặc đường dẫn thiếu."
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

## Cơ chế cần nắm {#theory}

Adapter map TreeNode, mapper áp dụng quy tắc nghiệp vụ, controller xử lý kết quả vắng và view xuất HTML từ ViewModel. Catalog fixture dùng SeoTitle hoặc Title và SeoDescription hoặc Summary. Với metadata built-in của Kentico, chọn tính năng page type thích hợp và đối chiếu cách đọc trên track hiện tại. Lab dùng field tự định nghĩa để quan sát rõ mapping.

## Liên hệ với React và TypeScript {#comparison}

Component chỉ nên nhận props trình bày. Razor nhận DetailPage chứa article, breadcrumb và related; DbContext hoặc IPageRetriever ở bên ngoài view.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d38"}

Mở /vi-VN/articles/razor và xem Response HTML để đọc title và meta description. So /vi-VN/articles/routing có SeoTitle riêng. Kiểm một slug thiếu trả 404. Field Body được render như text trong fixture; hướng dẫn render rich text thật cần quyết định nguồn và quy tắc xử lý nội dung trước khi dùng field HTML.

## Áp dụng vào Corporate Website {#application}

Chi tiết bài tái sử dụng ViewModel riêng dựa trên mạch MVC M03. Khi đổi source, layout và Razor vẫn đọc cùng DTO.

## Thực hành {#exercises}

Ghi các ô title, heading, description và status cho hai route có bài lẫn một route thiếu.

Mở lần lượt /vi-VN/articles/razor và /vi-VN/articles/routing. So h1 với title trong HTML, rồi thay slug bằng missing. Tìm nhánh trả 404 trong controller.

::exercise{id="ex38-seo"}

::exercise{id="ex38-missing"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz38"}

## Debug và lỗi thường gặp {#debug}

Nếu description trắng, kiểm fallback Summary. Nếu source trả record nhưng route thiếu, so mapping path qua PageUrlRetriever. Nếu title xuất hiện đồng thời hai giá trị, kiểm layout đọc ViewData.

## Tổng kết và nguồn {#summary}

DTO đủ để render SEO, ảnh và body. Người dùng nhận 404 khi page không có tại scope đã chọn.

[Editing metadata of pages](https://docs.kentico.com/13/managing-website-content/working-with-pages/editing-metadata-of-pages)
