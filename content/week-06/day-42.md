---
{
  "id": "d42",
  "weekId": "w06",
  "day": 42,
  "kind": "review",
  "title": "Ôn feature nội dung động",
  "minutes": 90,
  "level": "intermediate",
  "prereqIds": [
    "d41"
  ],
  "outcomes": [
    "Tìm bước đầu tiên làm sai ngôn ngữ, đường dẫn hoặc tiêu đề bài.",
    "Đối chiếu trang công khai với bản xem trước và ghi rõ các bước cần CMS."
  ],
  "tags": [
    "Ôn tuần",
    "M06",
    "Preview"
  ],
  "sampleIds": [],
  "exerciseIds": [],
  "quizId": "quiz42",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Setting cache dependencies",
      "url": "https://docs.kentico.com/13/configuring-xperience/configuring-caching/setting-cache-dependencies",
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

Biên tập viên thấy đúng bản nháp nhưng có người báo rằng trang tiếng Anh đôi khi hiện tên tiếng Việt. Hãy mở cùng bài ở hai ngôn ngữ và lần theo dữ liệu để kiểm tra nhận định đó.

Ôn [ngày 41](#/lesson/d41). Dành 10 phút tái hiện, 40 phút sửa và kiểm, 15 phút ghi bằng chứng, 15 phút quiz và 10 phút đối chiếu bản mẫu.

## Cơ chế cần nắm {#theory}

Nếu trang tiếng Anh hiện tên tiếng Việt, trước tiên xem ngôn ngữ trong URL. Tiếp theo kiểm `ContentScope` mà controller tạo, dữ liệu tìm thấy theo đường dẫn và cuối cùng là khóa lưu tạm. Dừng ở bước đầu tiên có giá trị khác dự đoán.

## Chạy và lần theo ví dụ {#examples}

Từ `d42`, chạy hai lệnh dưới đây theo thứ tự. Chờ kiểm tra xong mới mở web.

```powershell
dotnet test m06/solution/Checks
dotnet run --project m06/solution/Web -- --urls http://127.0.0.1:5167
```

Mở `http://127.0.0.1:5167/vi-VN/articles/routing`, sau đó chỉ đổi `vi-VN` thành `en-US`. Ghi tên bài trong `h1`, tên trên thẻ trình duyệt và các mục trong đường dẫn phân cấp.

## Áp dụng vào Corporate Website {#application}

Chia bảng kết quả thành ba phần. Lưu URL và mã phản hồi từ web công khai, kết quả xem trước từ `ContentTests.cs`, và kết quả CMS nếu có sandbox. Mỗi phần dùng nguồn dữ liệu riêng.

## Thực hành {#exercises}

| Thử trên web mẫu | Đối chiếu sau khi tự dự đoán |
|---|---|
| `/vi-VN/articles/routing` | 200, tên Routing, tiêu đề SEO là Routing và MVC |
| `/en-US/articles/routing` | 200, tên Routing guide, đường dẫn Home → Articles → Routing guide ứng với 10 → 11 → 3 |
| `/vi-VN/articles?category=web&page=2` | Chỉ bài 3. Về trang trước có bài 7 và 1. |
| `/vi-VN/articles?q=zzz` | 200 với thông báo không có bài phù hợp |
| `/vi-VN/articles/missing` | 404 vì thiếu trang chi tiết |

Nếu lỗi ở thứ tự, xem `ListAsync`. Nếu sai ngôn ngữ, đối chiếu từng lượt trong [bài về cache](#/lesson/d41?section=exercises). Tắt web bằng `Ctrl+C` trước khi chạy lại bộ kiểm tra sau khi sửa.

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz42"}

## Debug và lỗi thường gặp {#debug}

Nếu title lẫn culture, kiểm cache key. Nếu title đúng mà breadcrumb lệch, kiểm node cha của chính snapshot. Nếu query đúng trong C# nhưng chưa đo trên CMS, giữ trạng thái not-run.

## Tổng kết và nguồn {#summary}

Nộp ma trận M06 và quiz tuần. Đối chiếu KX-P7-03 tới 06, ghi quan sát thực nếu có sandbox.

[Setting cache dependencies](https://docs.kentico.com/13/configuring-xperience/configuring-caching/setting-cache-dependencies)
