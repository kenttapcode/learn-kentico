---
{
  "id": "d05",
  "weekId": "w01",
  "day": 5,
  "kind": "lesson",
  "title": "Interface, abstract class và đa hình",
  "minutes": 120,
  "level": "basic",
  "prereqIds": [
    "d04"
  ],
  "outcomes": [
    "Dùng cùng một hàm để in riêng tiêu đề hoặc in cả mã và tiêu đề.",
    "Lấy mã và tên từ chính bài đang xử lý.",
    "Giải thích vì sao thay đối tượng định dạng lại thay đổi được kết quả."
  ],
  "tags": [
    "C#",
    "OOP",
    "Interface"
  ],
  "sampleIds": [
    "demo-d05"
  ],
  "exerciseIds": [
    "ex05-audit",
    "ex05-render"
  ],
  "quizId": "quiz05",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Interfaces",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/interfaces",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m01/day-05",
    "files": [
      "Lab.csproj",
      "Practice.cs",
      "Program.cs",
      "Contracts.cs"
    ]
  }
}
---

## Bắt đầu buổi học {#overview}

Cùng bài số 1, màn hình cần hiện `Razor` còn người kiểm tra muốn thấy `1 Razor`. Làm sao thay cách viết một dòng mà không phải sửa hàm in mỗi lần có thêm yêu cầu?

Ôn lại [bài ngày 4](#/lesson/d04). Dành 10 phút mở thư mục `d05`, chạy `dotnet run` và đối chiếu với [ví dụ](#examples).

## Một bài viết, hai cách trình bày {#theory}

Mở `Contracts.cs`. Dòng `record Article(int Id, string Title)` định nghĩa dữ liệu của một bài. Còn `IFormatter` định nghĩa việc cần làm với dữ liệu ấy. **Interface** là lời cam kết về những thao tác một đối tượng phải cung cấp. Ở đây chỉ có một thao tác, `string Format(Article article)`, nhận bài viết và trả về chữ.

| Bạn đọc ở đâu? | Điều cần tìm |
|---|---|
| `IFormatter` | Hàm nào phải có, nhận gì và trả gì? |
| `FormatterBase` | Lớp cơ sở dùng `abstract` để dành phần viết hàm cho lớp con. |
| `TitleFormatter` | `override` cung cấp cách làm cụ thể. Dấu `=>` ở đây nghĩa là trả luôn biểu thức bên phải. |
| `AuditFormatter` trong `Practice.cs` | Lớp này thực hiện trực tiếp `IFormatter`. Bạn sẽ tự viết phần trả về cả ID và tiêu đề. |

Nếu nhiều lớp cần dùng chung code, lớp cơ sở có thể chứa phần chung. Một lựa chọn khác là truyền vào một đối tượng phụ trách phần chung đó, ví dụ một hàm tạo tiền tố. Cách ghép đối tượng này gọi là **composition**.

## Liên hệ với JavaScript và TypeScript {#comparison}

TypeScript thường kiểm tra kiểu theo hình dạng. Với C#, class có method trùng tên vẫn phải khai báo thực hiện interface mới truyền vào nơi nhận interface được.

## Đọc và chạy ví dụ {#examples}

Đọc từ bên phải dấu `=` ở dòng đầu. Đối tượng thật được tạo là `TitleFormatter`. Bên trái cho biết người dùng biến `formatter` chỉ cần biết nó có hàm `Format`.

::sample{id="demo-d05"}

Dòng thứ hai tạo bài số 1, truyền nó vào `Format`, rồi in chuỗi nhận được. `TitleFormatter` chỉ lấy `article.Title`, vì thế kết quả thiếu số 1 là đúng.

Sau khi làm bài tập đầu, thử thay `new TitleFormatter()` bằng `new AuditFormatter()` trong `Program.cs`. Giữ nguyên dòng in và chạy lại. Khi thấy `1 Razor`, bạn vừa thay được hành vi mà không sửa nơi gọi `Format`.

## Áp dụng vào Article Manager {#application}

Đọc `AuditFormatter : IFormatter` là “lớp AuditFormatter cung cấp hàm mà IFormatter yêu cầu”. Bạn có thể tạo `new AuditFormatter()` hoặc `new TitleFormatter()`. Lớp có chữ `abstract` như `FormatterBase` chưa thể dùng với `new`.

Thử với bài số 3 tên Routing. `TitleFormatter` cho `Routing`. Trong `AuditFormatter`, dấu `$` trước chuỗi cho phép chèn giá trị trong `{}`. Chẳng hạn `$"Mã {article.Id}"` cho `Mã 3`. Bài tập yêu cầu `3 Routing`. Khi `Render.Line` gọi `formatter.Format(article)`, đối tượng bạn truyền vào quyết định cách in. Đó là một ví dụ về **đa hình**.

## Viết và kiểm tra trong IDE {#exercises}

Mở `Practice.cs`. Chỉ sửa phần nằm giữa hai dòng chú thích của từng bài. Lưu file rồi chạy lệnh tương ứng. Mỗi lệnh sẽ in `PASS` khi bạn làm đúng. Nếu chạy trước khi sửa, bạn sẽ thấy lỗi vì phần code ban đầu chưa hoàn chỉnh.

1. **20 phút** · Tìm `// audit`, sửa rồi chạy `dotnet run -- audit`.
2. **35 phút** · Tìm `// render`, sửa rồi chạy `dotnet run -- render`.

Bài 2 dùng lại kết quả của bài 1. Hãy chắc chắn lệnh kiểm `audit` đã in `PASS` trước khi kiểm `render`.

::exercise{id="ex05-audit"}

::exercise{id="ex05-render"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz05"}

## Chẩn đoán và sửa lỗi {#debug}

Nếu compiler báo không truyền được class vào parameter IFormatter, nhìn phần sau tên class. Nếu gọi nhầm implementation, kiểm instance được new ở chỗ cấu hình, rồi Step Into ở dòng Format.

## Ghi nhớ và tự kiểm {#summary}

Interface định nghĩa hành vi yêu cầu. Abstract base có thể cung cấp code chung. Đưa dependency vào parameter cho phép thay formatter trong cùng lượt chạy.

[Interfaces](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/interfaces)
