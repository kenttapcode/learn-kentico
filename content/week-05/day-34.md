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
    "Chọn cách gắn ảnh với nội dung và xử lý khi bài chưa có ảnh.",
    "So cùng một bài ở bản công khai và bản xem trước."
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

## Cùng một bài, hai người thấy hai tiêu đề {#theory}

Bài 1 đã đăng với tên Razor. Người biên tập lưu tên mới nhưng chưa đăng lại. Ghi ra hai dòng, một cho khách và một cho người đang xem trước. Lệnh `media` dùng dữ liệu mẫu để đối chiếu hai dòng đó và cả trường hợp bài thiếu ảnh.

Một ảnh logo dùng ở nhiều trang có thể được quản lý trong thư viện dùng chung (**media library**). Một tệp gắn riêng với một trang có thể là tệp đính kèm (**attachment**). Khi hiển thị ảnh, phần chữ `alt` mô tả ý nghĩa của ảnh ở chính chỗ nó xuất hiện.

Quy trình biên tập (**workflow**) quyết định khi nào bản nháp trở thành bản công khai. Trong lúc chờ, người xem trước có thể thấy nội dung khác khách truy cập. Hãy thử bài 1 đã có bản công khai và bài 2 mới chỉ có bản nháp. Khi thiếu ảnh, `ArticleMapper` đưa đường dẫn về `null` để giao diện có thể hiện lời nhắn thay thế.

## Liên hệ với React và TypeScript {#comparison}

Asset của một app React có thể dùng lại nhiều chỗ. Ảnh nội dung CMS còn có quyền biên tập, vòng đời và URL do CMS quản lý. Chọn cách tải theo case thực tế.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d34"}

Chạy media. Kiểm ID 1 public và preview khác nhau, ID 2 chỉ ở ảnh chụp preview. Nếu có sandbox, attach ảnh, thay title draft rồi mở hai cửa sổ visitor/editor trước và sau Publish. Ghi ID, culture và thời điểm.

## Áp dụng vào Corporate Website {#application}

Detail M06 hiển thị fallback nếu thiếu media. Trang cần xuất nội dung bắt buộc dù asset rỗng.

## Thực hành {#exercises}

Từ `d34`, chạy `dotnet run --project m05/solution/Trace -- media`. Dòng `Public` và `Editor fixture` là hai lần đọc cùng mã 1. Trong `m05/solution/Content/FixtureSource.cs`, tìm mảng `drafts`. Khi xem trước, bản nháp 1 thay bản đã đăng và có thêm bài 2. Khi đọc công khai, bài 2 vắng mặt.

`Media: (fallback)` xuất hiện khi đường dẫn ảnh là `null`. Để thử cả chuỗi chỉ có khoảng trắng, hãy thêm đoạn ở lời giải vào cuối `case "media"`, ngay trước `break;`, rồi chạy lại. Lúc này chính `ArticleMapper` quyết định có dùng ảnh hay không.

::exercise{id="ex34-missing-media"}

::exercise{id="ex34-workflow"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz34"}

## Debug và lỗi thường gặp {#debug}

Nếu visitor thấy draft, kiểm request context và setup cache. Nếu img hiện src rỗng, kiểm mapper trả null và nhánh Razor. Nếu ảnh trỏ sai môi trường, kiểm cách sinh URL của media/attachment.

## Tổng kết và nguồn {#summary}

File và phiên bản nội dung có vòng đời khác nhau. Không lấy Preview trong test làm bằng chứng publish trên CMS.

[Working with files](https://docs.kentico.com/13/managing-website-content/working-with-files)
