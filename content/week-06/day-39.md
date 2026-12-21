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
    "Dựng trình đơn theo thứ tự đã đặt và bỏ qua trang ẩn.",
    "Lần theo các trang cha để hiển thị đường dẫn phân cấp đúng ngôn ngữ."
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

## Từ bài đang đọc về trang chủ {#theory}

Đường dẫn phân cấp (breadcrumb) cần hiển thị từ gốc tới bài. Nhưng khi bắt đầu ở bài 1, ta lần ngược về cha 11 rồi mới tới gốc 10. Hãy tìm trong hàm `BreadcrumbAsync` chỗ đổi thứ tự từ `1 → 11 → 10` thành `10 → 11 → 1`.

Trình đơn điều hướng (**menu**) cho biết người đọc có thể đi đâu. Chỉ lấy những trang con được đánh dấu hiện trên menu rồi xếp theo thứ tự biên tập viên chọn. Đường dẫn phân cấp (**breadcrumb**) cho biết người đọc đang ở đâu, nên cần lần ngược các trang cha, kể cả khi một mục bị ẩn khỏi trình đơn.

Trên CMS, kiểm tra loại trang có bật tính năng Navigation và trang có được đánh dấu hiện trên menu hay không. Khi tạo liên kết, `IPageUrlRetriever` giúp lấy URL đã cấu hình cho trang.

## Liên hệ với React và TypeScript {#comparison}

Nested routes React có thể cung cấp parent chain từ router. CMS có cây nội dung và URL công khai đôi khi không trùng cấu trúc segment. Dùng ID quan hệ làm bằng chứng.

## Chạy và lần theo ví dụ {#examples}

Để thử các đường dẫn trong ví dụ, chạy `dotnet run --project m06/solution/Web -- --urls http://127.0.0.1:5167` từ `d39`. Mở đường dẫn sau `http://127.0.0.1:5167`.

::sample{id="demo-d39"}

Mở /vi-VN và /vi-VN/articles/razor, xem đường dẫn và phần tử aria-current. So /en-US/articles/razor để thấy tên cha English. Chạy test MenuAsync với parent 11 và quan sát node 13 không xuất hiện.

## Áp dụng vào Corporate Website {#application}

Navigation và breadcrumb giúp visitor chuyển giữa trang, listing và detail. Giữ cấu trúc dùng chung theo site/culture để tránh lẫn liên kết.

## Thực hành {#exercises}

Trong `m05/solution/Content/FixtureSource.cs`, tìm `Vietnamese()`. Bốn giá trị đầu trên mỗi dòng trang là mã, mã cha, thứ tự và cờ hiện trên menu. Hãy trả lời riêng hai câu.

- **Đi đâu từ đây?** Lấy con trực tiếp của trang 10 có `InMenu` bằng `true`, sắp theo `Order`. Làm lại với trang 11. Trang 13 tồn tại nhưng cờ bằng `false`.
- **Đang ở đâu?** Đứng tại bài 1, đi lên cha 11 rồi 10. Đảo dãy thành 10, 11, 1 để có đường dẫn phân cấp (breadcrumb). Bài 1 vẫn xuất hiện ở đây dù không có trên menu.

Đối chiếu với `MenuAsync` và `BreadcrumbAsync` trong `m06/solution/Core/ContentFeatures.cs`. Xem danh sách Chương mục trên `/vi-VN`. Thanh điều hướng chung trong `_Layout.cshtml` có các liên kết viết sẵn. Chạy `dotnet test m06/solution/Checks --filter ScopeAndNavigationKeepTreeAndCulture` để kiểm riêng cách chọn mục và đường dẫn.

::exercise{id="ex39-menu"}

::exercise{id="ex39-crumb"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz39"}

## Debug và lỗi thường gặp {#debug}

Nếu đường cha bị đứt, kiểm missing parent hoặc cycle. Nếu link sai culture, kiểm scope của dữ liệu dùng cho menu. Nếu node giả bị ẩn cả khi mở URL, xem việc lọc menu đã bị dùng nhầm cho lookup.

## Tổng kết và nguồn {#summary}

Menu lọc cờ, breadcrumb lần cha, URL lấy từ source tương ứng. aria-current xác định mục đang đọc.

[Building website navigation](https://docs.kentico.com/13/developing-websites/building-website-navigation)
