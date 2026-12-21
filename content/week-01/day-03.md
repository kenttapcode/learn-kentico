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
    "Gửi một lệnh lạ rồi một lệnh đúng trong cùng phiên.",
    "Biết lúc nào trả UNKNOWN và lúc nào trả MISSING.",
    "Xử lý trường hợp không tìm thấy bài để chương trình tiếp tục nhận lệnh."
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

Bạn gõ nhầm `oops`, sau đó gõ đúng `list`. Chương trình cần trả lời hai lần và tiếp tục chạy. Ta sẽ tách phần xử lý **một lệnh** ra khỏi phần đọc **nhiều lệnh**, giống như tách hàm xử lý một lần bấm khỏi màn hình đang mở.

Ôn lại [bài ngày 2](#/lesson/d02). Dành 10 phút mở thư mục `d03`, chạy `dotnet run` và đối chiếu với [ví dụ](#examples).

## Trả lời một lệnh rồi nhận lệnh kế {#theory}

Trong [ngày 2](#/lesson/d02?section=exercises), `return null` kết thúc một lần gọi `ReadId`. Lần này hãy nhìn vào `string Dispatch(string command)` trong `Practice.cs`. Đây là một phương thức (method), tức một hàm nằm trong lớp. Nó nhận chuỗi `command` và trả về một chuỗi.

Thử theo dõi lệnh `" LIST "`. Gọi `Trim()` để bỏ khoảng trắng hai đầu, được `"LIST"`. Gọi tiếp `ToLowerInvariant()` để đổi về chữ thường, được `"list"`. Lúc này phép so sánh `== "list"` mới đúng. Nếu cần kiểm hai điều kiện bằng `&&`, chương trình chỉ kiểm vế phải khi vế trái đúng.

| Câu lệnh | Nếu đang duyệt nhiều lệnh thì chuyện gì xảy ra? |
|---|---|
| `return "UNKNOWN";` trong Dispatch | Hàm trả chuỗi cho nơi gọi. Vòng lặp ở ngoài hàm vẫn có thể đọc lệnh tiếp theo. |
| `continue;` trong vòng lặp | Bỏ phần còn lại của lượt này, sang lượt kế. |
| `break;` trong vòng lặp | Thoát vòng lặp gần nhất. Nếu đang ở trong `switch` lồng trong vòng lặp, `break` thoát `switch` trước. |

Lệnh gõ sai là tình huống có thể dự đoán và xử lý bằng `if`. Một hàm có sẵn đôi khi báo thất bại bằng **ngoại lệ** (exception). Từ khóa `throw` phát tín hiệu lỗi. Khối `catch` có kiểu phù hợp cho phép ta xử lý lỗi đó. Nếu không bắt được, thông tin lỗi kèm danh sách các hàm đã gọi nhau (stack trace) giúp tìm vị trí xảy ra lỗi.

## Liên hệ với JavaScript và TypeScript {#comparison}

switch và return quen thuộc trong event handler JavaScript. Với C#, chữ ký string Dispatch(string command) buộc các nhánh hoàn tất bình thường trả string, compiler sẽ chỉ ra đường đi bị thiếu.

## Đọc và chạy ví dụ {#examples}

Chương trình mẫu có sẵn hai lệnh, chạy theo thứ tự từ trái sang phải. Hãy thử đoán số dòng được in.

::sample{id="demo-d03"}

Lượt 1, `command` là `"oops"`, nên nhánh `else` in “Lệnh lạ”. Lượt 2, `command` là `"list"`, nên nhánh `if` in “Danh sách”. Ví dụ dùng `Console.WriteLine` để bạn thấy đường đi. Trong bài tập, `Dispatch` sẽ **trả về** chuỗi để chương trình kiểm tra có thể so sánh kết quả.

Tiếp theo, xem hàm `FindTitle` trong `Practice.cs`. Nó trả `"Razor"` cho ID 1 và phát sinh `KeyNotFoundException` khi thiếu bài. Đoạn minh họa dưới đây cho thấy cách bắt đúng lỗi này bên trong lớp `Lookup`.

```csharp
try
{
    string title = FindTitle(1);
    Console.WriteLine(title);
}
catch (KeyNotFoundException)
{
    Console.WriteLine("Không tìm thấy bài");
}
```

Với 1, luồng chạy đến WriteLine trong try. Đổi thành 99, dòng in trong try được bỏ qua và catch in thông báo. Trong bài tập, thay thao tác in bằng return để nơi gọi nhận được kết quả.

## Áp dụng vào Article Manager {#application}

Có hai chỗ dễ nhầm. Người dùng nhập `hello` thì `Dispatch` trả `UNKNOWN` vì không nhận ra lệnh. Khi đã biết cần tìm bài nhưng kho thiếu mã đó, `FindTitle` báo lỗi `KeyNotFoundException`. Hàm bọc bên ngoài bắt đúng lỗi ấy và trả `MISSING`. Cả hai kết quả đều có thể được in ra trước khi hỏi lệnh tiếp theo.

## Viết và kiểm tra trong IDE {#exercises}

Mở `Practice.cs`. Chỉ sửa phần nằm giữa hai dòng chú thích của từng bài. Lưu file rồi chạy lệnh tương ứng. Mỗi lệnh sẽ in `PASS` khi bạn làm đúng. Nếu chạy trước khi sửa, bạn sẽ thấy lỗi vì phần code ban đầu chưa hoàn chỉnh.

1. **20 phút** · Tìm `// dispatch`, sửa rồi chạy `dotnet run -- dispatch`.
2. **35 phút** · Tìm `// recover`, sửa rồi chạy `dotnet run -- recover`.

::exercise{id="ex03-dispatch"}

::exercise{id="ex03-recover"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz03"}

## Chẩn đoán và sửa lỗi {#debug}

Nếu terminal dừng sau lệnh sai, đặt breakpoint ngay trước return trong vòng đọc và theo bước. Nếu mọi lỗi đều hiện “ID thiếu”, kiểm tra catch có đang bắt Exception chung thay vì KeyNotFoundException.

## Ghi nhớ và tự kiểm {#summary}

`return` kết thúc hàm đang chạy. Trong `Dispatch`, nó trả chữ về cho đoạn mã gọi hàm. Ở phần chính của chương trình, `return` có thể kết thúc cả phiên. Hãy thử giải thích vì sao sau một lệnh lạ, người dùng vẫn cần gõ được `list`.

[Exception handling](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/exception-handling)
