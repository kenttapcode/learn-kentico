---
{
  "id": "d43",
  "weekId": "w07",
  "day": 43,
  "kind": "lesson",
  "title": "Page Builder, editable area và widget zone",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d42"
  ],
  "outcomes": [
    "Vẽ vị trí một thành phần từ mẫu toàn trang đến đúng vùng chứa nó.",
    "Tìm vùng có thể chỉnh sửa trong cấu trúc mẫu và xác định bước cần thử trong CMS."
  ],
  "tags": [
    "Page Builder",
    "Editable area",
    "Widget zone"
  ],
  "sampleIds": [
    "demo-d43"
  ],
  "exerciseIds": [
    "ex43-tree",
    "ex43-area"
  ],
  "quizId": "quiz43",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Page Builder development",
      "url": "https://docs.kentico.com/13/developing-websites/page-builder-development",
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
      "m06/solution/Web/Views/Content/Info.cshtml",
      "m07/solution/Builder/Builder.csproj",
      "m07/solution/Builder/LandingPlans.cs",
      "m07/solution/Builder/LandingArticles.cs",
      "m07/solution/Builder/Contact.cs",
      "m07/solution/Web/BuilderWeb.csproj",
      "m07/solution/Web/BuilderRegistration.cs",
      "m07/solution/Web/LandingController.cs",
      "m07/solution/Site/BuilderSite.csproj",
      "m07/solution/Site/Program.cs",
      "m07/solution/Web/Views/_ViewImports.cshtml",
      "m07/solution/Web/Views/Landing/Index.cshtml",
      "m07/solution/Web/Views/Landing/_Hero.cshtml",
      "m07/solution/Web/Views/Landing/_Faq.cshtml",
      "m07/solution/Web/Views/Landing/_Cta.cshtml",
      "m07/solution/Web/Views/Landing/_ImageText.cshtml",
      "m07/solution/Web/Views/Landing/_Articles.cshtml",
      "m07/solution/Web/Views/Landing/Receipt.cshtml",
      "m07/solution/Web/wwwroot/builder.css",
      "m07/solution/Web/wwwroot/media/layout.png",
      "m07/kentico/BuilderBridge.csproj",
      "m07/kentico/ComponentRegistration.cs",
      "m07/kentico/Properties.cs",
      "m07/kentico/ArticlesWidget.cs",
      "m07/kentico/TopicComponent.cs",
      "m07/kentico/Views/_ViewImports.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/Hero.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/Faq.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/Cta.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/ImageText.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/Articles.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/TwoColumns.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/LandingTemplate.cshtml",
      "m07/kentico/Views/Shared/KxWidgets/ContentTemplate.cshtml",
      "m07/kentico/Views/Shared/FormComponents/_Corporate_Topic.cshtml",
      "m07/starter/README.md",
      "m07/README.md",
      "lab-notes/KX13-P8.md"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Editor cần một vùng cho Hero ở đầu trang và một vùng đặt CTA. Bạn xác định ai sở hữu từng lớp bố cục trước khi viết widget.

Ôn [ngày 42](#/lesson/d42). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Tìm vị trí của một khối nội dung {#theory}

Bắt đầu với tiêu đề “Corporate Website” trên trang mẫu. Lần từ trong ra ngoài, khối Hero này có mã `hero-a`, nằm trong vùng `lead` của phần `hero`. Mỗi cấp trả lời một câu hỏi khác nhau. Đó là nội dung gì, đặt ở đâu và thuộc phần bố cục nào?

Bắt đầu từ trang lớn nhất rồi đi dần vào trong. **Template** là khung toàn trang. Trong khung có vùng cho phép biên tập (**editable area**). Một khối bố cục (**section**) có thể chia vùng này thành hai cột. Mỗi vị trí để đặt nội dung là một **zone**. Một thành phần như biểu ngữ hoặc nút liên hệ là một **widget**.

Mỗi vị trí có mã để chương trình biết nội dung nằm ở đâu. Nếu đổi mã, hãy kiểm tra nội dung đã lưu trước đó. Trong mẫu, các thuộc tính `data-` trên HTML giúp bạn nhìn rõ từng cấp. Để thử thao tác kéo thả và lưu, cần dùng giao diện Page Builder trên CMS.

## Liên hệ với React và TypeScript {#comparison}

Editable area gần một vùng composition cấp trang. Zone giữ danh sách các component instance với props riêng, tương tự danh sách component React có ID, nhưng Page Builder quản lý cấu hình lưu của editor.

## Chạy và lần theo ví dụ {#examples}

Để xem trang mẫu, chạy `dotnet run --project m07/solution/Site -- --urls http://127.0.0.1:5168` trong `d43`. Mở `http://127.0.0.1:5168/vi-VN/landing`.

::sample{id="demo-d43"}

Trong DevTools, bắt đầu từ data-template, lần data-area, data-section, data-zone và data-widget. Ghi chú cây tại README. Với sandbox, bật UsePageBuilder trong AddKentico của host, có styles/scripts, template dùng editable-area và section dùng widget-zone theo Core Tag Helpers.

## Áp dụng vào Corporate Website {#application}

Giữ một area có identifier corporate-main và tạo hai zone cho hero, một zone actions cho CTA. Các bài sau thêm widget và đổi layout trên đúng cây này.

## Thực hành {#exercises}

Mở `/vi-VN/landing`, bấm `F12`, chọn **Elements**. Đây là nơi xem các phần tử HTML mà trình duyệt đã dựng (DOM). Nhấn `Ctrl+F`, tìm `data-widget="hero-a"` rồi nhìn lần lượt các thẻ cha bao quanh nó.

| Thuộc tính | Câu hỏi cần trả lời | Giá trị ở ví dụ |
|---|---|---|
| `data-template` | Toàn trang theo mẫu nào? | `landing` |
| `data-area` | Vùng nội dung nào được bố trí? | `corporate-main` |
| `data-section` | Khối bố cục nào? | `hero` |
| `data-zone` | Vị trí nào trong khối? | `lead` |
| `data-widget` | Thành phần cụ thể nào? | `hero-a` |

Lặp lại với `cta-contact`. Sau đó mở `/vi-VN/content` và tìm `data-section`. Chỉ tính các phần tử có thuộc tính này. Biểu mẫu liên hệ nằm ngoài `corporate-main`.

::exercise{id="ex43-tree"}

::exercise{id="ex43-area"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz43"}

## Debug và lỗi thường gặp {#debug}

Nếu không có vùng sửa trong sandbox, kiểm Page Builder đã bật, page có context, template đã chọn và assets đã tải. Trong fixture, nếu thiếu CTA, xem nó có nằm trong information/actions và template có section đó.

## Tổng kết và nguồn {#summary}

Chỉ ra đường Landing → corporate-main → information → actions → cta-contact. Mốc giao diện editor vẫn not-run trên máy nếu sandbox chưa được cấp.

[Page Builder development](https://docs.kentico.com/13/developing-websites/page-builder-development)
