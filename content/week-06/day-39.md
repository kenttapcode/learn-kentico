---
{
  "id": "d39",
  "weekId": "w06",
  "day": 39,
  "kind": "lesson",
  "title": "Navigation, breadcrumb và page URL",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d38"
  ],
  "outcomes": [
    "Dựng menu theo thứ tự editor, bỏ node ẩn.",
    "Lần parent để dựng breadcrumb đúng culture."
  ],
  "tags": [
    "Navigation",
    "Breadcrumb",
    "Page URL"
  ],
  "sampleIds": [
    "demo-d39"
  ],
  "exerciseIds": [
    "ex39-menu",
    "ex39-crumb"
  ],
  "quizId": "quiz39",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Building website navigation",
      "url": "https://docs.kentico.com/13/developing-websites/building-website-navigation",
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

Bài viết Razor ở dưới Articles. Menu không hiện trang Resources vì editor đã ẩn nó, nhưng vị trí hiện tại vẫn cần hiển thị rõ.

Ôn [ngày 38](#/lesson/d38). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Menu lấy các node con có cờ hiển thị rồi sắp Order. Breadcrumb bắt đầu ở node hiện tại, lần ParentId tới root và đảo danh sách. InMenu điều khiển navigation; breadcrumb vẫn có thể đi qua cha ẩn nếu URL truy cập được. Với Xperience 13 kiểm navigation feature của page type và cờ của từng trang. Dùng IPageUrlRetriever để tôn trọng URL do hệ thống cấu hình thay vì nối alias path.

## Liên hệ với React và TypeScript {#comparison}

Nested routes React có thể cung cấp parent chain từ router. CMS có cây nội dung và URL công khai đôi khi không trùng cấu trúc segment. Dùng ID quan hệ làm bằng chứng.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d39"}

Mở /vi-VN và /vi-VN/articles/razor, xem đường dẫn và phần tử aria-current. So /en-US/articles/razor để thấy tên cha English. Chạy test MenuAsync với parent 11 và quan sát node 13 không xuất hiện.

## Áp dụng vào Corporate Website {#application}

Navigation và breadcrumb giúp visitor chuyển giữa trang, listing và detail. Giữ cấu trúc dùng chung theo site/culture để tránh lẫn liên kết.

## Thực hành {#exercises}

In bảng ID, ParentId, Order, InMenu và Path. Với sandbox, bật tính năng Navigation item rồi đổi Show in menu của một page và so response.

Trong FixtureSource.cs, lấy các dòng có ParentId 10. Chỉ giữ InMenu và sắp theo Order. Với breadcrumb ID 1, lần theo cha tới root rồi đảo thứ tự để ghi từ root xuống trang hiện tại.

::exercise{id="ex39-menu"}

::exercise{id="ex39-crumb"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz39"}

## Debug và lỗi thường gặp {#debug}

Nếu đường cha bị đứt, kiểm missing parent hoặc cycle. Nếu link sai culture, kiểm scope của dữ liệu dùng cho menu. Nếu node giả bị ẩn cả khi mở URL, xem việc lọc menu đã bị dùng nhầm cho lookup.

## Tổng kết và nguồn {#summary}

Menu lọc cờ, breadcrumb lần cha, URL lấy từ source tương ứng. aria-current xác định mục đang đọc.

[Building website navigation](https://docs.kentico.com/13/developing-websites/building-website-navigation)
