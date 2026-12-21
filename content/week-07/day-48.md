---
{
  "id": "d48",
  "weekId": "w07",
  "day": 48,
  "kind": "lesson",
  "title": "Form Builder và custom form component",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d47"
  ],
  "outcomes": [
    "Theo dõi một lần gửi biểu mẫu từ nhập dữ liệu đến nhận số phiếu.",
    "Phân biệt phiếu trong bộ nhớ của ứng dụng mẫu với bản ghi của CMS."
  ],
  "tags": [
    "Form Builder",
    "Submission",
    "Validation"
  ],
  "sampleIds": [
    "demo-d48"
  ],
  "exerciseIds": [
    "ex48-invalid",
    "ex48-receipt"
  ],
  "quizId": "quiz48",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Developing form components",
      "url": "https://docs.kentico.com/13/developing-websites/form-builder-development/developing-form-components",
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

Visitor cần gửi email giả, chọn chủ đề và viết nội dung thử. Một lần gửi sai phải báo lỗi. Lần hợp lệ tạo một receipt.

Ôn [ngày 47](#/lesson/d47). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Điều gì xảy ra sau khi bấm Gửi? {#theory}

Lần đầu bỏ trống chủ đề. Bạn cần thấy biểu mẫu kèm lỗi và chưa có biên nhận. Lần sau nhập đủ dữ liệu thử. Theo dõi hai yêu cầu liên tiếp trong Network để biết lúc nào ứng dụng ghi thông tin và lúc nào nó chỉ hiển thị biên nhận.

Trong Form Builder, người biên tập chọn các trường, còn mỗi lần người dùng gửi thành công tạo một bản ghi. Để đọc mã của một trường tùy chỉnh, tìm `BindableProperty` để biết giá trị nào nhận từ biểu mẫu, `GetValue` để lấy giá trị và `SetValue` để đặt lại giá trị. Ví dụ `TopicComponent` chỉ chấp nhận một số chủ đề.

Trang mẫu dùng biểu mẫu MVC. `ModelState` giữ lỗi nhập liệu. Khi mọi trường đều hợp lệ, `FixtureInbox` lưu lời nhắn trong bộ nhớ rồi ứng dụng chuyển đến trang xem phiếu. Nếu khởi động lại web, các phiếu thử sẽ mất.

## Liên hệ với React và TypeScript {#comparison}

React form nhận local state, nhưng server vẫn kiểm email, topic và nội dung. PRG giúp browser không lặp thao tác khi tải lại trang sau submit.

## Chạy và lần theo ví dụ {#examples}

Để xem trang mẫu, chạy `dotnet run --project m07/solution/Site -- --urls http://127.0.0.1:5168` trong `d48`. Mở `http://127.0.0.1:5168/vi-VN/landing`.

::sample{id="demo-d48"}

Nhập email sai và topic rỗng, kiểm lỗi. Sau đó thử `learner@example.test`, General và lời nhắn giả. Bật Preserve log, xem POST 302 và GET receipt. Reload. Sandbox tạo form Contact với trường Required, thêm Corporate.Topic và Form widget, rồi đối chiếu submission trong administration.

## Áp dụng vào Corporate Website {#application}

M07 bàn giao validation và luồng submission. PB-01 và FB-01 là điều kiện editor có Form Builder và quyền kiểm record.

## Thực hành {#exercises}

Dùng một phiên web vừa khởi động để số phiếu bắt đầu từ 1. Mở `/vi-VN/landing#contact`, bật **Network → Preserve log**. Thử theo thứ tự sau.

1. Nhập `learner@example.test` và lời nhắn `Thử liên hệ`, để trống chủ đề. Nhấn **Gửi fixture**. Nếu trình duyệt chặn trước khi gửi, bạn chưa kiểm tra được phía máy chủ. Khi POST tới ứng dụng, lỗi nhập liệu phải đưa bạn về biểu mẫu và chưa cấp phiếu.
2. Chọn `General`, gửi lại cùng dữ liệu. Dòng POST trả 302, tiếp theo là GET `/vi-VN/landing/receipt/1`. Tải lại URL này, số phiếu vẫn là 1.
3. Trong `m07/solution/Builder/Contact.cs`, xem ba giá trị trong `ContactTopics.Options`. Đối chiếu nhánh từ chối chủ đề ngoài danh sách ở `LandingController.Contact`. Danh sách chọn bình thường chỉ chứa các giá trị hợp lệ. Mẫu lưu phiếu trong bộ nhớ của web cục bộ.

::exercise{id="ex48-invalid"}

::exercise{id="ex48-receipt"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz48"}

## Debug và lỗi thường gặp {#debug}

Nếu POST trả 400 tức thì, kiểm token và cookie cùng phiên. Nếu có lỗi mà vẫn lưu, xem nhánh ModelState và thứ tự gọi inbox.Add. Nếu form Xperience chưa hiện trong builder, kiểm register và field settings.

## Tổng kết và nguồn {#summary}

Binding lấy input, validation quyết định lưu, PRG giữ refresh ở GET. Fixture inbox không xác nhận Form Builder Xperience đã lưu.

[Developing form components](https://docs.kentico.com/13/developing-websites/form-builder-development/developing-form-components)
