---
{
  "id": "d41",
  "weekId": "w06",
  "day": 41,
  "kind": "lesson",
  "title": "Preview, caching, dependency và localization",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d40"
  ],
  "outcomes": [
    "Kiểm tra khách chỉ thấy bài đã đăng và đúng ngôn ngữ.",
    "Mô phỏng xuất bản và kiểm tra bản lưu nào cần được làm mới."
  ],
  "tags": [
    "Preview",
    "Cache",
    "Localization"
  ],
  "sampleIds": [
    "demo-d41"
  ],
  "exerciseIds": [
    "ex41-isolate",
    "ex41-invalidate"
  ],
  "quizId": "quiz41",
  "compatibilityIds": [
    "page-routing-preview"
  ],
  "sources": [
    {
      "title": "Adding preview mode support",
      "url": "https://docs.kentico.com/13/developing-websites/retrieving-content/adding-preview-mode-support",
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

Editor sửa Razor nhưng visitor vẫn đọc bản cũ đã publish. Sau publish, cache của đúng culture cần được thay mới.

Ôn [ngày 40](#/lesson/d40). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Lần theo một lần xuất bản {#theory}

Ghi ba cột trên giấy cho bài Razor. Cột đầu là khách đọc tiếng Việt, cột sau là người xem bản nháp, cột cuối là khách đọc tiếng Anh. Khi đăng bản tiếng Việt, dự đoán cột nào cần lấy lại dữ liệu. Lần theo từng dòng kiểm tra trong ví dụ để đối chiếu.

Để khỏi đọc lại nguồn mỗi lần, ứng dụng lưu tạm kết quả (**cache**). Cần một khóa để tìm lại đúng bản đã lưu. Trong mẫu, mỗi bản chứa cả dữ liệu của một website và một ngôn ngữ nên khóa gồm `Site` và `Culture`. Nếu chỉ lưu kết quả của từng bộ lọc, khóa còn cần phân biệt những bộ lọc đó.

Lượt xem trước đọc thẳng từ nguồn để bản nháp không thay thế bản công khai. Sau khi xuất bản, loại bản lưu cũ (**invalidation**) để lần đọc tiếp theo lấy nội dung mới. Với CMS, hãy kiểm tra thao tác xuất bản thực sự báo thay đổi cho khóa phụ thuộc tương ứng và thử riêng trường hợp thiếu bản dịch.

## Liên hệ với React và TypeScript {#comparison}

Cache API ở front end thường key theo URL và params. Với CMS, version và quyền tham gia quyết định dữ liệu. Bản preview không được dùng lại cho visitor khi khớp path.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d41"}

Đọc test và chạy. Xem trước khi invalidation, bản cache public vi-VN vẫn giữ giá trị cũ. Xem en-US không bị xóa entry. Trong sandbox dùng hai phiên visitor và editor có quyền, kiểm preview khi cache ấm, publish rồi mở lại visitor. Ghi config culture fallback và dependency áp dụng.

## Áp dụng vào Corporate Website {#application}

M06 giữ preview trong nhánh kiểm thử riêng, public route chỉ đọc Published. Khi chạy Kentico dùng đúng pipeline preview tích hợp.

::compatibility{id="page-routing-preview"}

## Thực hành {#exercises}

Chạy `dotnet test m06/solution/Checks --filter PreviewBypassesCacheAndPublishInvalidatesOnlyOneCulture` từ `d41`. Kết quả kiểm tra chỉ cho biết đạt hay lỗi. Để đọc từng giá trị, tìm hàm cùng tên trong `m06/solution/Checks/ContentTests.cs` và theo từng dòng `Assert`.

| Lượt đọc bài 1 | Giá trị cần thấy | Lý do |
|---|---|---|
| Công khai tiếng Việt lần đầu | Razor | Chưa có bản lưu (cache lạnh) |
| Xem trước rồi trở về công khai | Razor · bản nháp, sau đó Razor | Bản xem trước đọc riêng |
| Sau `SimulatePublish`, trước `Invalidate` | Razor | Vẫn dùng bản lưu cũ (cache ấm) |
| Sau `Invalidate` cho tiếng Việt | Razor đã phát hành | Bản cũ đã bị loại và dữ liệu được đọc lại |
| Đọc lại tiếng Anh | Razor guide | Bản lưu tiếng Anh vẫn còn |

Trang công khai của lab luôn dùng `Published`. Phép thử xem trước nằm trong bộ kiểm tra. Ghi riêng các ca CMS ở KX-P7-05 và 06.

::exercise{id="ex41-isolate"}

::exercise{id="ex41-invalidate"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz41"}

## Debug và lỗi thường gặp {#debug}

Nếu visitor thấy bản nháp, kiểm setup preview và cache key. Nếu culture lẫn, so key site/culture. Nếu publish không đổi public, kiểm dummy key được CMS touch và scope của cache.

## Tổng kết và nguồn {#summary}

Kiểm cách kết hợp site/culture/version trước khi cache. Fixture chứng minh policy cache độc lập; CMS cần trace thật.

[Adding preview mode support](https://docs.kentico.com/13/developing-websites/retrieving-content/adding-preview-mode-support)
