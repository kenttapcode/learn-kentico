---
{
  "id": "d36",
  "weekId": "w06",
  "day": 36,
  "kind": "lesson",
  "title": "Content tree-based routing và custom route",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d35"
  ],
  "outcomes": [
    "Chọn routing theo cây hoặc route tùy chỉnh.",
    "Detail fixture mở đúng culture và trả 404 khi thiếu."
  ],
  "tags": [
    "Routing",
    "Content tree",
    "Culture"
  ],
  "sampleIds": [
    "demo-d36"
  ],
  "exerciseIds": [
    "ex36-route",
    "ex36-context"
  ],
  "quizId": "quiz36",
  "compatibilityIds": [
    "page-routing-preview"
  ],
  "sources": [
    {
      "title": "Setting up content tree-based routing",
      "url": "https://docs.kentico.com/13/developing-websites/implementing-routing/content-tree-based-routing/setting-up-content-tree-based-routing",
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

Visitor chia sẻ URL trang bài ở tiếng Anh. Trang phải hiển thị đúng phiên bản ngôn ngữ, còn URL không có bản dịch trả trạng thái theo chính sách đã chọn.

Ôn [ngày 35](#/lesson/d35). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Content tree-based routing sinh URL cho page type có URL feature và ánh xạ page vào endpoint đã đăng ký. IPageDataContextRetriever đọc page context của request. Với custom route, app có thể tìm page theo tham số rồi khởi tạo context khi cần preview hoặc builder. Fixture có route MVC riêng, tra path chính xác trong snapshot theo culture. Trong sandbox, kiểm chính sách combine with default culture thay vì suy từ fixture không fallback.

## Liên hệ với React và TypeScript {#comparison}

Router của React thường chọn component theo path. Kentico còn chọn trang đã lưu, phiên bản dịch và cấu hình page type trước khi view render.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d36"}

Chạy Web M06 theo README. Mở /vi-VN/articles/razor, /en-US/articles/razor và /fr-FR/articles/razor. Đọc ContentController.Detail và log status. Nếu có sandbox, bật content tree routing, chọn page type có URL và dùng route registration theo hướng dẫn Core. Giữ một route ứng dụng độc lập cho chức năng không xuất phát từ page type.

## Áp dụng vào Corporate Website {#application}

M06 gắn Detail vào cùng seed M05. Hành vi 404 trong app fixture là chính sách demo rõ ràng. Trên CMS, xác nhận cả URL của ngôn ngữ thiếu và quyền của user.

::compatibility{id="page-routing-preview"}

## Thực hành {#exercises}

Ghi hai test 200 khác title, một test slug sai và một test culture ngoài phạm vi. Ghi chính sách ngôn ngữ áp dụng.

Khởi động m06/solution/Web theo README. Thử /vi-VN/articles/razor, /en-US/articles/razor và /fr-FR/articles/razor. Ghi URL, title và status; sau đó đặt hai đường đi từ URL tới view cạnh nhau.

::exercise{id="ex36-route"}

::exercise{id="ex36-context"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz36"}

## Debug và lỗi thường gặp {#debug}

Nếu URL hợp lệ trả 404, kiểm culture, slug và type. Nếu cùng đường dẫn ra sai ngôn ngữ, kiểm scope và URL do service sinh. Nếu tính năng cần page context nhưng custom route thiếu, xem bước initialize.

## Tổng kết và nguồn {#summary}

URL → routing → page context theo culture → lookup → 200 hoặc 404. Giữ app fixture độc lập với Kentico runtime.

[Setting up content tree-based routing](https://docs.kentico.com/13/developing-websites/implementing-routing/content-tree-based-routing/setting-up-content-tree-based-routing)
