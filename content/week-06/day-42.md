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
    "Khoanh vùng lỗi routing, lookup, mapping và cache.",
    "Chạy ma trận public/editor và ghi điều kiện sandbox."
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

Ticket báo editor thấy bản nháp đúng nhưng hai culture ở public có thể lẫn title. Kiểm các lớp theo thứ tự từ URL đến cache và DTO.

Ôn [ngày 41](#/lesson/d41). Dành 10 phút tái hiện, 40 phút sửa và kiểm, 15 phút ghi bằng chứng, 15 phút quiz và 10 phút đối chiếu reference.

## Cơ chế cần nắm {#theory}

Để tái hiện, trace culture từ routing xuống ContentScope. So node đường dẫn và record được mapper nhận. Kiểm rằng các ca page thiếu trả 404, filter rỗng trả 200 và preview đọc trực tiếp ngữ cảnh riêng.

## Chạy và lần theo ví dụ {#examples}

Chạy test m06/solution/Checks và Web theo README. Đối chiếu paging, breadcrumb, title/description, related và ảnh thiếu. In bảng ba cột HTTP public, fixture editor và CMS editor.

## Áp dụng vào Corporate Website {#application}

Bàn giao nền đọc nội dung cho P8. Ca staging và editor builder cần sandbox riêng và quyền được cấp.

## Thực hành {#exercises}

Thử đường dẫn /en-US/articles/routing sau khi đã mở tiếng Việt. Dự đoán title, chuỗi ID tổ tiên và status. Đối chiếu lần lượt với seed và HTTP để tìm bước đầu tiên sai.

Trước khi mở đáp án, thử sửa một nhánh: bỏ culture khỏi key trong bản làm việc hoặc đổi thứ tự Rank/ID. Chạy lại test để thấy vị trí lỗi, rồi phục hồi quy tắc.

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz42"}

## Debug và lỗi thường gặp {#debug}

Nếu title lẫn culture, kiểm cache key. Nếu title đúng mà breadcrumb lệch, kiểm node cha của chính snapshot. Nếu query đúng trong C# nhưng chưa đo trên CMS, giữ trạng thái not-run.

## Tổng kết và nguồn {#summary}

Nộp ma trận M06 và quiz tuần. Đối chiếu KX-P7-03 tới 06, ghi quan sát thực nếu có sandbox.

[Setting cache dependencies](https://docs.kentico.com/13/configuring-xperience/configuring-caching/setting-cache-dependencies)
