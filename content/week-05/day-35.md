---
{
  "id": "d35",
  "weekId": "w05",
  "day": 35,
  "kind": "review",
  "title": "Ôn mô hình CMS",
  "minutes": 90,
  "level": "intermediate",
  "prereqIds": [
    "d34"
  ],
  "outcomes": [
    "Trace field từ page type tới ArticleDetail.",
    "Ghi độc lập kết quả fixture, build API và ca CMS chưa chạy."
  ],
  "tags": [
    "Ôn tuần",
    "M05",
    "Xperience 13"
  ],
  "sampleIds": [],
  "exerciseIds": [],
  "quizId": "quiz35",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "ASP.NET Core development",
      "url": "https://docs.kentico.com/13/developing-websites/developing-xperience-applications-using-asp-net-core",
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
      "lab-notes/KX13.md"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Ticket bàn giao yêu cầu một dev khác giải thích title và category đi từ page type tới view. Trước khi mở lời giải, đọc README M05 rồi chọn nhánh theo checklist CMS-01.

Ôn [ngày 34](#/lesson/d34). Dành 10 phút tái hiện, 40 phút sửa và kiểm, 15 phút ghi bằng chứng, 15 phút quiz và 10 phút đối chiếu reference.

## Cơ chế cần nắm {#theory}

Ghi đường field → TreeNode hoặc generated class → adapter → ArticleVersion → ViewModel. So con đường fixture với con đường request Kentico. Dành riêng một ô cho điều kiện license, quyền editor và draft được publish thật.

## Chạy và lần theo ví dụ {#examples}

Chạy tree, model, map, retrieve, media. Đối chiếu parent 11, ID 7,1 và fallback metadata. Build KenticoBridge nếu restore package có thể thực hiện.

## Áp dụng vào Corporate Website {#application}

Bàn giao domain và seed cho M06. Không ghi thao tác CMS thành công chỉ vì trace fixture đúng.

## Thực hành {#exercises}

Trong bản sao fixture, đổi SEO title của ID 7, giữ Title. Ghi heading và metadata mong đợi rồi kiểm qua mapper. Ghi site và culture của snapshot đã dùng.

Nộp bảng đầu ra từng lệnh, 2 ảnh hoặc đoạn log khi có quyền sandbox, và checklist KX-P7-01..05 với bằng chứng riêng.

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz35"}

## Debug và lỗi thường gặp {#debug}

Nếu output lệch, kiểm scope và version trước khi gỡ mapper. Nếu build không restore, kiểm đúng hotfix và gói ghi trong Bridge csproj.

## Tổng kết và nguồn {#summary}

So solution với bài của bạn và ghi phần thay đổi hôm sau gồm route, paging, navigation và cache.

[ASP.NET Core development](https://docs.kentico.com/13/developing-websites/developing-xperience-applications-using-asp-net-core)
