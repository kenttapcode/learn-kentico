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
    "Tạo Article có ID chỉ đọc và cập nhật tiêu đề qua một method kiểm tra.",
    "Phân biệt tên có khoảng trắng ở hai đầu với tên rỗng.",
    "Giữ nguyên object khi validation thất bại."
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

Editor đổi tiêu đề một bài đã có liên kết cố định theo ID. Nếu đổi tên thất bại, cả ID lẫn tên hiện tại phải còn nguyên.

Ôn lại [bài ngày 3](#/lesson/d03). Dành 10 phút đầu để tải ZIP, giải nén vào thư mục riêng, mở terminal cạnh global.json và chạy `dotnet run`. Các lab dùng SDK 10.0.401, target net10.0.

## Giữ Article hợp lệ sau mọi thay đổi {#theory}

Class mô tả dữ liệu và hành vi. new cấp phát object rồi chạy constructor. Constructor là thời điểm đặt các điều kiện ban đầu. Property có get chỉ cho caller đọc, còn private set cho code trong class gán lại. Ràng buộc bất biến là điều phải đúng sau mỗi thao tác thành công, chẳng hạn title luôn có ký tự hiển thị.

Hai biến tham chiếu có thể cùng trỏ tới một Article. Việc đổi title qua biến thứ hai tác động object mà biến đầu nhìn thấy. Kiểm dữ liệu trước khi gán để throw không để lại object hỏng. String.IsNullOrWhiteSpace bao phủ null, chuỗi trống và chuỗi toàn dấu cách.

## Liên hệ với JavaScript và TypeScript {#comparison}

TypeScript private chủ yếu được kiểm lúc biên dịch. Trong C#, quyền truy cập là thành phần của kiểu trong assembly. Cả hai đều cần tự viết quy tắc title hợp lệ, chỉ thêm annotation không tự trim dữ liệu.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d04"}

DemoArticle dùng public setter để quan sát alias. Thử gán chuỗi rỗng qua editor và thấy article cũng mang giá trị đó. Trong bài tập, đóng setter và buộc mọi lần đổi tên qua Rename.

## Áp dụng vào Article Manager {#application}

Lệnh edit chỉ cần đưa ID và tên mới vào Article Manager. Constructor và Rename dùng chung điều kiện để tạo mới và chỉnh sửa tuân cùng một quy tắc.

## Viết và kiểm tra trong IDE {#exercises}

Mở Practice.cs. Giữ Program.cs để đối chiếu đầu vào và kết quả. Với mỗi bài, thay toàn bộ phần giữa hai dòng chú thích mang tên bài. Chạy lệnh kiểm trong tiêu chí sau mỗi lần sửa. Phân bổ 20 phút cho bài đầu và 35 phút cho bài sau.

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
