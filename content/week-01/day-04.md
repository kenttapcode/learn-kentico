---
{
  "id": "d04",
  "weekId": "w01",
  "day": 4,
  "kind": "lesson",
  "title": "Class, constructor, property và access modifier",
  "minutes": 120,
  "level": "basic",
  "prereqIds": [
    "d03"
  ],
  "outcomes": [
    "Tạo một bài viết có mã cố định và đổi tên qua hàm Rename.",
    "Phân biệt tên có khoảng trắng ở hai đầu với tên chỉ có khoảng trắng.",
    "Giữ nguyên tên cũ nếu tên mới không hợp lệ."
  ],
  "tags": [
    "C#",
    "OOP",
    "Article"
  ],
  "sampleIds": [
    "demo-d04"
  ],
  "exerciseIds": [
    "ex04-title",
    "ex04-rename"
  ],
  "quizId": "quiz04",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Objects in C#",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/objects",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m01/day-04",
    "files": [
      "Lab.csproj",
      "Practice.cs",
      "Program.cs",
      "DemoArticle.cs"
    ]
  }
}
---

## Bắt đầu buổi học {#overview}

Bài số 3 có tiêu đề “Routing”. Người biên tập xóa hết chữ rồi bấm lưu. Chương trình cần báo lỗi và vẫn giữ “Routing”. Nếu họ nhập `" URL "`, chương trình cần lưu “URL” và giữ nguyên mã 3.

Ôn lại [bài ngày 3](#/lesson/d03). Dành 10 phút mở thư mục `d04`, chạy `dotnet run` và đối chiếu với [ví dụ](#examples).

## Ai được phép đổi tiêu đề? {#theory}

Mở `DemoArticle.cs`. Một lớp (**class**) mô tả dữ liệu và thao tác chung cho các bài viết. `new DemoArticle(3, "Routing")` tạo một bài cụ thể (**object**). Hàm được gọi lúc tạo bài có cùng tên lớp, gọi là **constructor**. Nó nhận mã 3, tiêu đề “Routing” và gán vào hai thuộc tính (**property**) `Id` và `Title`.

So sánh các dòng khai báo trong `DemoArticle.cs` và `Practice.cs`.

| Cú pháp | Từ bên ngoài đối tượng, bạn làm được gì? |
|---|---|
| `Id { get; }` | Đọc mã. Constructor gán mã khi tạo bài. |
| `Title { get; set; }` | Đọc và tự gán tên mới, kể cả chuỗi trống. |
| `Title { get; private set; }` | Đọc tên. Việc gán tên do chính lớp xử lý, chẳng hạn trong `Rename`. |

Vì vậy lớp `Article` có thể buộc mọi lần đổi tên đi qua một bước kiểm tra. `string.IsNullOrWhiteSpace` phát hiện cả `null`, chuỗi rỗng lẫn chuỗi chỉ có khoảng trắng. Nếu tên hợp lệ, dùng `Trim()` để bỏ khoảng trắng ở hai đầu.

## Liên hệ với JavaScript và TypeScript {#comparison}

TypeScript private chủ yếu được kiểm lúc biên dịch. Trong C#, quyền truy cập là thành phần của kiểu trong assembly. Cả hai đều cần tự viết quy tắc title hợp lệ, chỉ thêm annotation không tự trim dữ liệu.

## Đọc và chạy ví dụ {#examples}

Hai biến `article` và `editor` trong ví dụ có tạo ra hai bài viết không? Đếm số lần xuất hiện của `new` rồi đoán tên sẽ in ra.

::sample{id="demo-d04"}

Chỉ một bài được tạo. Dòng `var editor = article;` cho biến thứ hai tham chiếu đến cùng bài đó. Vì thế sửa qua `editor` rồi đọc qua `article` vẫn thấy tên mới “URL”. Từ khóa `var` để trình biên dịch suy ra kiểu biến từ giá trị bên phải.

Trong `Practice.cs`, thuộc tính `Title` đã có `private set`. Hãy thử nghĩ theo thứ tự “kiểm tra tên → nhận tên đã làm sạch → gán”. Nếu bước đầu báo lỗi, hai bước sau không chạy, nên tên cũ vẫn còn.

## Áp dụng vào Article Manager {#application}

Giả sử tên hiện tại là “Razor”. Trong `Titles.Clean`, nếu tên mới chỉ gồm khoảng trắng, dùng `throw new ArgumentException("Thiếu tiêu đề");` để báo dữ liệu sai. `throw` dừng hàm tại đó và chuyển quyền xử lý cho đoạn `catch` phù hợp.

Khi đổi tên bằng `Title = Titles.Clean(title);`, C# tính vế phải trước. Nếu `Clean` báo lỗi thì phép gán chưa xảy ra, nên tên vẫn là “Razor”. Nếu bạn nhập `"  Tin mới  "`, hàm trả `"Tin mới"` rồi `Title` mới đổi.

## Viết và kiểm tra trong IDE {#exercises}

Mở `Practice.cs`. Chỉ sửa phần nằm giữa hai dòng chú thích của từng bài. Lưu file rồi chạy lệnh tương ứng. Mỗi lệnh sẽ in `PASS` khi bạn làm đúng. Nếu chạy trước khi sửa, bạn sẽ thấy lỗi vì phần code ban đầu chưa hoàn chỉnh.

1. **20 phút** · Tìm `// title`, sửa rồi chạy `dotnet run -- title`.
2. **35 phút** · Tìm `// rename`, sửa rồi chạy `dotnet run -- rename`.

Trong `Practice.cs`, hàm tạo của `Article` đã gọi `Titles.Clean`. Hãy kiểm tra `Clean` riêng trước khi dùng lại trong `Rename`.

::exercise{id="ex04-title"}

::exercise{id="ex04-rename"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz04"}

## Chẩn đoán và sửa lỗi {#debug}

Khi title mất sau lần sửa lỗi, xem thứ tự Trim, kiểm tra và gán. Nếu ID thay đổi khi rename, kiểm tra caller có tạo object mới hoặc cho Id một public setter.

## Ghi nhớ và tự kiểm {#summary}

`get;` giữ ID ổn định. `private set;` giới hạn điểm ghi title. Thử title toàn khoảng trắng rồi xem trạng thái object cũ ngay sau catch.

[Objects in C#](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/objects)
