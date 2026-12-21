---
{
  "id": "d49",
  "weekId": "w07",
  "day": 49,
  "kind": "review",
  "title": "Ôn Page Builder",
  "minutes": 90,
  "level": "intermediate",
  "prereqIds": [
    "d48"
  ],
  "outcomes": [
    "Kiểm tra bố cục, các thành phần hiển thị và một lần gửi liên hệ.",
    "Ghi rõ những thao tác chỉnh sửa còn cần thử trên CMS."
  ],
  "tags": [
    "Ôn tuần",
    "M07",
    "Page Builder"
  ],
  "sampleIds": [],
  "exerciseIds": [],
  "quizId": "quiz49",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Xperience Tag Helpers",
      "url": "https://docs.kentico.com/13/developing-websites/developing-xperience-applications-using-asp-net-core/reference-xperience-tag-helpers",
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

Trên trang Landing, bạn cần đưa nút Liên hệ lên trước phần câu hỏi thường gặp. Trước khi sửa, hãy xác định vị trí của nút và dự đoán trang Content có thay đổi theo hay không.

Ôn [ngày 48](#/lesson/d48). Dành 10 phút tái hiện, 40 phút sửa và kiểm, 15 phút ghi bằng chứng, 15 phút quiz và 10 phút đối chiếu bản mẫu.

## Cơ chế cần nắm {#theory}

Dùng nút “Liên hệ” để tự kiểm tra cách đọc bố cục. Nó nằm trong vùng `actions`, thuộc khối `information` của mẫu Landing. Đổi thứ tự khối sẽ đưa cả vùng đi theo. Đổi thứ tự thành phần bên trong `actions` chỉ ảnh hưởng đến vùng đó.

## Chạy và lần theo ví dụ {#examples}

Mở terminal ở `d49` và chạy lệnh dưới đây. Mở từng đường dẫn sau `http://127.0.0.1:5168`. Trong **Elements**, so thứ tự các phần tử có `data-section`.

```powershell
dotnet run --project m07/solution/Site -- --urls http://127.0.0.1:5168
```

| Đường dẫn | Thứ tự các khối trong `corporate-main` |
|---|---|
| `/vi-VN/landing` | hero → information → listing |
| `/vi-VN/landing?alternate=true` | information → hero → listing |
| `/vi-VN/content` | listing |

Cả ba đều có biểu mẫu liên hệ vì nó nằm sau vùng này trong `Index.cshtml`.

## Áp dụng vào Corporate Website {#application}

Lưu cây bố cục trước và sau khi đổi thứ tự, mã hai bài cùng số phiếu. Tuần 8 sẽ thay cách chọn bài trong widget `latest` và dùng lại chính giao diện này.

## Thực hành {#exercises}

1. Dùng bản sao thư mục `d49`. Trong `m07/solution/Builder/LandingPlans.cs`, đưa dòng tạo `cta-contact` lên trước cụm `new Faq(...)` trong `actions`. Giữ `cta-empty` ở cuối. Dừng web cũ rồi chạy lại lệnh trên từ bản sao.
2. Nút Liên hệ phải đứng trước câu hỏi đầu tiên trên Landing. Content vẫn chỉ có khối listing. Trong `hero`, kiểm tra tiêu đề hai bên khác nhau và chỉ `hero-b` có ảnh kèm chữ mô tả.
3. Kiểm mã bài trong `latest` là 7, 1. Nhấn Liên hệ, gửi một lần với dữ liệu giả như [ngày 48](#/lesson/d48?section=exercises). Tải lại trang kết quả và ghi số phiếu.
4. Đối chiếu kết quả với `lab-notes/KX13-P8.md`. Việc sửa cấu hình bằng mã chỉ kiểm trang mẫu. Nếu chưa vào CMS, ghi `not-run` cho thao tác kéo thả, lưu và mở lại bằng trình biên tập.

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz49"}

## Debug và lỗi thường gặp {#debug}

Nếu thiếu widget, bắt đầu ở template và area rồi lần tới widget instance. Nếu data khác, xác minh scope. Nếu sửa editor không lưu, kiểm quyền và context theo KX13-P8.

## Tổng kết và nguồn {#summary}

Reference M07 có source fixture và Bridge đã build. Ca editor và Form Builder thật được theo dõi ở PB-01..04, FB-01.

[Xperience Tag Helpers](https://docs.kentico.com/13/developing-websites/developing-xperience-applications-using-asp-net-core/reference-xperience-tag-helpers)
