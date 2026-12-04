---
{
  "id": "d03",
  "weekId": "w01",
  "day": 3,
  "kind": "lesson",
  "title": "Operator, control flow, method, parameter và exception",
  "minutes": 120,
  "level": "basic",
  "prereqIds": [
    "d02"
  ],
  "outcomes": [
    "Gửi lệnh lạ rồi lệnh đúng trong cùng phiên và quan sát hai phản hồi.",
    "Lệnh lạ vẫn cho phép gọi Dispatch với lệnh kế.",
    "Hai lần đọc kế tiếp đều trả đúng."
  ],
  "tags": [
    "C#",
    "Control flow",
    "CLI"
  ],
  "sampleIds": [
    "demo-d03"
  ],
  "exerciseIds": [
    "ex03-dispatch",
    "ex03-recover"
  ],
  "quizId": "quiz03",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Exception handling",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/exception-handling",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m01/day-03",
    "files": [
      "Lab.csproj",
      "Practice.cs",
      "Program.cs"
    ]
  }
}
---

## Bắt đầu buổi học {#overview}

Một lỗi chính tả trong lệnh tìm bài không nên kết thúc phiên biên tập. Bạn sẽ tách quyết định xử lý lệnh khỏi vòng đọc terminal.

Ôn lại [bài ngày 2](#/lesson/d02). Dành 10 phút đầu để tải ZIP, giải nén vào thư mục riêng, mở terminal cạnh global.json và chạy `dotnet run`. Các lab dùng SDK 10.0.401, target net10.0.

## Điều phối lệnh và phục hồi sau lỗi {#theory}

Method nhận dữ liệu qua parameter và trao lại kết quả bằng return. return chỉ rời method hiện tại. break rời vòng lặp hoặc switch gần nhất, còn continue chuyển tới lượt lặp tiếp theo. Dùng điều kiện && khi muốn kiểm vế phải chỉ khi vế trái đúng.

Dữ liệu do người dùng nhập sai là một nhánh bình thường, có thể trả thông báo. Exception mang kiểu lỗi và stack trace khi một thao tác không thực hiện được. Catch ở biên chỉ khi có thể phản hồi hoặc phục hồi, và bắt kiểu cụ thể. Ví dụ, caller có thể báo ID thiếu khi đọc từ dictionary, còn lỗi lập trình vẫn cần chẩn đoán.

## Liên hệ với JavaScript và TypeScript {#comparison}

switch và return quen thuộc trong event handler JavaScript. Với C#, chữ ký string Dispatch(string command) buộc các nhánh hoàn tất bình thường trả string, compiler sẽ chỉ ra đường đi bị thiếu.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d03"}

Theo dấu hai lần lặp. Mỗi lần chỉ tính một chuỗi phản hồi. Thử thêm break sau Console.WriteLine rồi dự đoán phản hồi biến mất ở lượt nào.

## Áp dụng vào Article Manager {#application}

Đặt Dispatch bên dưới vòng đọc. Vòng ngoài duy nhất quyết định khi nào thoát. Khi thêm lệnh tìm ở ngày 6, caller có thể dùng lại kết quả parse ID từ ngày 2.

## Viết và kiểm tra trong IDE {#exercises}

Mở Practice.cs. Giữ Program.cs để đối chiếu đầu vào và kết quả. Với mỗi bài, thay toàn bộ phần giữa hai dòng chú thích mang tên bài. Chạy lệnh kiểm trong tiêu chí sau mỗi lần sửa. Phân bổ 20 phút cho bài đầu và 35 phút cho bài sau.

::exercise{id="ex03-dispatch"}

::exercise{id="ex03-recover"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz03"}

## Chẩn đoán và sửa lỗi {#debug}

Nếu terminal dừng sau lệnh sai, đặt breakpoint ngay trước return trong vòng đọc và theo bước. Nếu mọi lỗi đều hiện “ID thiếu”, kiểm tra catch có đang bắt Exception chung thay vì KeyNotFoundException.

## Ghi nhớ và tự kiểm {#summary}

Viết rõ parameter và kiểu trả về. Phân biệt return trong Dispatch và return trong entry point. Chạy hai lệnh kế tiếp để phát hiện một nhánh vô tình kết thúc cả phiên.

[Exception handling](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/exception-handling)
