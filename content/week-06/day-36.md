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
    "Giải thích hai cách tìm trang dựa trên URL.",
    "Mở đúng bài theo ngôn ngữ và nhận 404 khi không có trang."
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

## Đổi ngôn ngữ bằng đường dẫn {#theory}

Giữ nguyên `/articles/razor` và chỉ thay phần đầu của đường dẫn từ `/vi-VN` sang `/en-US`. Cả hai đều hỏi về bài Razor nhưng cần đọc hai bản dịch khác nhau. Thử thêm `/fr-FR` để xem ứng dụng mẫu xử lý trường hợp thiếu bản dịch thế nào.

Có hai cách để biết người dùng đang mở trang nào.

- Khi định tuyến theo cây, Kentico dựa trên URL của trang và cấu hình loại trang. Ứng dụng dùng `IPageDataContextRetriever` để lấy thông tin trang đã chọn cho yêu cầu hiện tại.
- Khi tự đặt đường dẫn, ứng dụng nhận các phần của URL rồi tự tìm trang. Nếu dùng chức năng xem trước hay Page Builder, cần xác định nơi ứng dụng khởi tạo thông tin trang cho những chức năng ấy.

Web mẫu dùng cách thứ hai. Nó tìm đúng đường dẫn trong dữ liệu của ngôn ngữ đã chọn. Nếu CMS có cấu hình dùng ngôn ngữ mặc định khi thiếu bản dịch, hãy kiểm tra tình huống đó riêng.

## Liên hệ với React và TypeScript {#comparison}

Router của React thường chọn component theo path. Kentico còn chọn trang đã lưu, phiên bản dịch và cấu hình page type trước khi view render.

## Chạy và lần theo ví dụ {#examples}

Để thử các đường dẫn trong ví dụ, chạy `dotnet run --project m06/solution/Web -- --urls http://127.0.0.1:5167` từ `d36`. Mở đường dẫn sau `http://127.0.0.1:5167`. Lệnh build bên dưới chỉ kiểm tra mã tích hợp Kentico. Dùng terminal khác để chạy lệnh đó.

::sample{id="demo-d36"}

Chạy Web M06 theo README. Mở /vi-VN/articles/razor, /en-US/articles/razor và /fr-FR/articles/razor. Đọc ContentController.Detail và log status. Nếu có sandbox, bật content tree routing, chọn page type có URL và dùng route registration theo hướng dẫn Core. Giữ một route ứng dụng độc lập cho chức năng không xuất phát từ page type.

## Áp dụng vào Corporate Website {#application}

M06 gắn Detail vào cùng seed M05. Hành vi 404 trong app fixture là chính sách demo rõ ràng. Trên CMS, xác nhận cả URL của ngôn ngữ thiếu và quyền của user.

::compatibility{id="page-routing-preview"}

## Thực hành {#exercises}

Từ `d36`, mở web theo lệnh ở ví dụ. Nối từng đường dẫn sau vào `http://127.0.0.1:5167`. Phần cuối URL nhận diện bài (slug), chẳng hạn `razor`. Giữ nguyên một phần, chỉ thay phần còn lại để biết điều gì làm kết quả đổi.

| Đường dẫn | Kết quả của web mẫu |
|---|---|
| `/vi-VN/articles/razor` | 200, Razor |
| `/en-US/articles/razor` | 200, Razor guide |
| `/vi-VN/articles/missing` | 404 vì thiếu bài |
| `/fr-FR/articles/razor` | 404 vì ngôn ngữ nằm ngoài phạm vi mẫu |

Mở `m06/solution/Web/Controllers/ContentController.cs` và tìm nơi chọn ngôn ngữ trước khi gọi `DetailAsync`. Đối chiếu với ví dụ CMS ở trên. Ghi rõ ở mỗi cách, ai tìm trang dựa trên URL.

::exercise{id="ex36-route"}

::exercise{id="ex36-context"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz36"}

## Debug và lỗi thường gặp {#debug}

Nếu URL hợp lệ trả 404, kiểm culture, slug và type. Nếu cùng đường dẫn ra sai ngôn ngữ, kiểm scope và URL do service sinh. Nếu tính năng cần page context nhưng custom route thiếu, xem bước initialize.

## Tổng kết và nguồn {#summary}

URL → routing → page context theo culture → lookup → 200 hoặc 404. Giữ app fixture độc lập với Kentico runtime.

[Setting up content tree-based routing](https://docs.kentico.com/13/developing-websites/implementing-routing/content-tree-based-routing/setting-up-content-tree-based-routing)
