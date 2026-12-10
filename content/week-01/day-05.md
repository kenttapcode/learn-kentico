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
    "Chuyển giữa hai formatter khi gọi cùng một hàm in.",
    "Formatter đọc chính ID và title của từng article.",
    "Một method hỗ trợ cả hai implementation."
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

Editor muốn đọc một dòng ngắn trên console, còn người review muốn giữ ID trong transcript. Hai cách trình bày cùng đọc một bài.

Ôn lại [bài ngày 4](#/lesson/d04). Dành 10 phút đầu để tải ZIP, giải nén vào thư mục riêng, mở terminal cạnh global.json và chạy `dotnet run`. Các lab dùng SDK 10.0.401, target net10.0.

## Chọn cách trình bày qua interface {#theory}

Interface công bố hợp đồng mà caller cần. Một class thực hiện interface cung cấp method đúng chữ ký. Khi biến có kiểu interface trỏ tới một instance cụ thể, lời gọi được chuyển đến implementation của instance đó. Abstract class cho phép chia sẻ cả hành vi và trạng thái. Lớp con override phần biến đổi, còn caller vẫn dùng hợp đồng chung.

Nếu các formatter chỉ cần cùng một chữ ký, interface là đủ. Nếu mỗi formatter đều tạo cùng một prefix, có thể gom hành vi vào base class hoặc đưa đối tượng tạo prefix vào constructor. Cách thứ hai là composition và cho phép đổi prefix độc lập với kiểu formatter.

## Liên hệ với JavaScript và TypeScript {#comparison}

TypeScript thường kiểm tra kiểu theo hình dạng. Với C#, class có method trùng tên vẫn phải khai báo thực hiện interface mới truyền vào nơi nhận interface được.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d05"}

Mở Contracts.cs, lần theo IFormatter đến TitleFormatter.Format. Đổi implementation nhưng giữ kiểu của biến formatter để thấy caller chỉ phụ thuộc chữ ký.

## Áp dụng vào Article Manager {#application}

Lệnh list dùng một formatter cho mọi article. Khi xuất transcript M01, thay formatter ở đầu phiên. Dữ liệu trong Article vẫn nguyên vẹn.

## Viết và kiểm tra trong IDE {#exercises}

Mở Practice.cs. Với mỗi bài, chỉ sửa các dòng bên trong cặp chú thích mang tên bài. Chữ ký hàm, lớp và chương trình kiểm tra đã có sẵn. Dành 20 phút cho `audit` rồi 35 phút cho `render`. Sau mỗi lần sửa, chạy `dotnet run -- audit` hoặc `dotnet run -- render` tương ứng.

Theo một lời gọi formatter.Format(article). Xem kiểu IFormatter ở tham số và lớp cụ thể được truyền cho nó. Đổi formatter tại nơi gọi. Hàm nhận giữ nguyên nhưng chuỗi in ra thay đổi.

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
