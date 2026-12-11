---
{
  "id": "d34",
  "weekId": "w05",
  "day": 34,
  "kind": "lesson",
  "title": "Media, attachment, workflow và publishing",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d33"
  ],
  "outcomes": [
    "Chọn tài nguyên media hoặc attachment phù hợp.",
    "So draft và bản publish, kiểm giao diện khi thiếu ảnh."
  ],
  "tags": [
    "Media",
    "Workflow",
    "Publishing"
  ],
  "sampleIds": [
    "demo-d34"
  ],
  "exerciseIds": [
    "ex34-missing-media",
    "ex34-workflow"
  ],
  "quizId": "quiz34",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Working with files",
      "url": "https://docs.kentico.com/13/managing-website-content/working-with-files",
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

Editor thêm ảnh cho Razor rồi sửa title trước khi publish. Visitor vẫn thấy nội dung đã publish và trang cần render nếu ảnh chưa có.

Ôn [ngày 33](#/lesson/d33). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Cơ chế cần nắm {#theory}

Media library phù hợp tệp dùng lại; attachment gắn với page theo mô hình đính kèm của CMS. Lưu ALT theo ngữ cảnh sử dụng và ánh xạ URL trong adapter. Workflow quyết định bản nháp và bản được xuất bản. Preview editor có thể hiển thị latest, public đọc published. Fixture có hai phiên bản ID 1 và draft-only ID 2. Mapper biến URL trống thành null để Razor chọn fallback.

## Liên hệ với React và TypeScript {#comparison}

Asset của một app React có thể dùng lại nhiều chỗ. Ảnh nội dung CMS còn có quyền biên tập, vòng đời và URL do CMS quản lý. Chọn cách tải theo case thực tế.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d34"}

Chạy media. Kiểm ID 1 public và preview khác nhau, ID 2 chỉ ở ảnh chụp preview. Nếu có sandbox, attach ảnh, thay title draft rồi mở hai cửa sổ visitor/editor trước và sau Publish. Ghi ID, culture và thời điểm.

## Áp dụng vào Corporate Website {#application}

Detail M06 hiển thị fallback nếu thiếu media. Trang cần xuất nội dung bắt buộc dù asset rỗng.

## Thực hành {#exercises}

Ghi hai cột public/editor. Khi có sandbox dùng ảnh lab có quyền phân phối và kiểm ALT trong HTML.

Chạy dotnet run --project m05/solution/Trace -- media. Từ cùng ID 1, đánh dấu giá trị nào đến từ public, giá trị nào từ preview. Trên sandbox, ghi riêng kết quả sau thao tác publish.

::exercise{id="ex34-missing-media"}

::exercise{id="ex34-workflow"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz34"}

## Debug và lỗi thường gặp {#debug}

Nếu visitor thấy draft, kiểm request context và setup cache. Nếu img hiện src rỗng, kiểm mapper trả null và nhánh Razor. Nếu ảnh trỏ sai môi trường, kiểm cách sinh URL của media/attachment.

## Tổng kết và nguồn {#summary}

File và phiên bản nội dung có vòng đời khác nhau. Không lấy Preview trong test làm bằng chứng publish trên CMS.

[Working with files](https://docs.kentico.com/13/managing-website-content/working-with-files)
