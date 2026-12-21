---
{
  "id": "d02",
  "weekId": "w01",
  "day": 2,
  "kind": "lesson",
  "title": "Kiểu dữ liệu, nullable và chuyển kiểu",
  "minutes": 120,
  "level": "basic",
  "prereqIds": [
    "d01"
  ],
  "outcomes": [
    "Đổi chuỗi “007” thành mã bài 7 và hiển thị “Draft” nếu bài viết chưa có ngày đăng.",
    "Phân biệt chuỗi rỗng, null, số 0 và ID hợp lệ.",
    "Kiểm tra ngày trước khi lấy giá trị để định dạng."
  ],
  "tags": [
    "C#",
    "Nullable",
    "Validation"
  ],
  "sampleIds": [
    "demo-d02",
    "demo-d02-dates"
  ],
  "exerciseIds": [
    "ex02-parse",
    "ex02-date"
  ],
  "quizId": "quiz02",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Int32.TryParse",
      "url": "https://learn.microsoft.com/en-us/dotnet/api/system.int32.tryparse?view=net-10.0",
      "checkedOn": "2026-12-21"
    },
    {
      "title": "Console.ReadLine",
      "url": "https://learn.microsoft.com/en-us/dotnet/api/system.console.readline?view=net-10.0",
      "checkedOn": "2026-12-21"
    },
    {
      "title": "Nullable value types",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/nullable-value-types",
      "checkedOn": "2026-12-21"
    },
    {
      "title": "Nullable reference types",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/null-safety/nullable-reference-types",
      "checkedOn": "2026-12-21"
    }
  ],
  "lab": {
    "directory": "samples/m01/day-02",
    "files": [
      "Lab.csproj",
      "Practice.cs",
      "Program.cs"
    ]
  }
}
---

## Khi người dùng gõ 007 {#overview}

Bạn đang làm ô tìm bài viết theo mã số (ID). Người dùng gõ `007`. Ô nhập đưa cho bạn **ba ký tự** `"007"`, còn hàm tìm bài cần **một số nguyên** `7`. Nếu người dùng gõ `abc` hoặc `0`, bạn sẽ báo ID không hợp lệ. Hai trường hợp này sai vì hai lý do khác nhau.

Hôm nay bạn viết hai hàm. `ReadId` quyết định có mã để tìm bài hay chưa. `Label` quyết định hiện ngày đăng hay chữ `Draft` (bản nháp). Bạn có thể đọc ví dụ và đoán kết quả trước khi chạy thử.

Dành 10 phút mở thư mục `d02` và tìm hai file. `Program.cs` chứa ví dụ và phần kiểm tra đã viết sẵn. Bạn chỉ sửa `Practice.cs`. Nếu chưa quen cách [chạy chương trình](#/lesson/d01?section=examples), [viết điều kiện if](#/lesson/cs03) hoặc [trả kết quả bằng return](#/lesson/cs04), hãy xem lại ví dụ ngắn tương ứng.

## Có chữ, có số hay chưa có gì? {#theory}

Hãy đọc `string? raw` từ trái sang phải. `string` là kiểu chuỗi, `?` cho biết giá trị có thể là `null` (không có chuỗi), còn `raw` là tên biến lưu dữ liệu ban đầu. Khi đọc một dòng bằng `Console.ReadLine()`, có ba tình huống dễ lẫn.

| Thao tác | Giá trị của `raw` | Ý nghĩa |
|---|---|---|
| Gõ 0 rồi nhấn Enter | `"0"` | Một ký tự |
| Chỉ nhấn Enter | `""` | Có dòng, dài 0 ký tự |
| Hết dữ liệu để đọc (EOF) | `null` | Không còn dòng nào |

Để đi từ chuỗi đến ID, hỏi lần lượt hai câu.

1. **Có đọc được một số nguyên không?** `int` là kiểu số nguyên. `int.TryParse` thử chuyển chuỗi thành một số thuộc kiểu này. Với `"abc"`, ta dừng ở đây.
2. **Số ấy có lớn hơn 0 không?** Ứng dụng quy định mã bài bắt đầu từ 1. Với `"0"`, ta đọc được số nhưng phải từ chối mã. Với `"007"`, ta giữ số 7.

`ReadId` cần trả được cả số 7 lẫn trạng thái “chưa có ID dùng được”. Vì vậy kiểu kết quả là `int?`. Dấu hỏi trong `int?` nghĩa là biến có thể chứa một số nguyên hoặc `null`. Kiểu cho phép thiếu giá trị như vậy được gọi là **nullable**.

## So với ô nhập trong JavaScript {#comparison}

Trong JavaScript, thử nhẩm `Number("")` và `Number("0")`. Cả hai đều cho số 0. Trong C#, `int.TryParse` còn cho biết việc chuyển đổi có thành công hay không. Nhờ vậy ta phân biệt được ô trống với người vừa nhập số 0.

Nếu quen TypeScript, hãy đọc `string?` gần như `string | null`. Với chuỗi, dấu hỏi giúp trình biên dịch cảnh báo khi bạn dùng một chuỗi có thể thiếu. Với `int?`, chương trình còn lưu được trạng thái có số hay chưa có số khi đang chạy.

## Đọc ba dòng C# và thử sáu đầu vào {#examples}

Trong 30 phút đọc và thử ví dụ, bắt đầu bằng lệnh `dotnet run` tại `d02`. Chương trình dùng sẵn chuỗi `"007"`, nên bạn không cần gõ ID. Thử đoán hai giá trị mà dòng cuối sẽ in.

::sample{id="demo-d02"}

1. Dòng đầu đặt chuỗi `"007"` vào biến `raw`.
2. Dòng thứ hai cho **hai kết quả**. Hàm trả về `true` hoặc `false` vào biến `parsed` có kiểu `bool` (đúng hoặc sai). Cụm `out int id` tạo biến số nguyên `id` để hàm ghi số vừa đọc vào đó.
3. Dòng cuối in `parsed` ở bên trái và `id` ở bên phải. Dấu `|` ở giữa chỉ dùng để ngăn cách. `True | 7` nghĩa là “đọc được số, số đó là 7”.

**Thử dự đoán.** Với `"abc"` và `"0"`, bên nào của dấu `|` sẽ thay đổi? Chạy `dotnet run -- compare` để xem ba cột đầu. Cột cuối là kết quả mà bạn sẽ tự viết trong bài tập 1.

| `raw` | `parsed` | `id` | `ReadId` cần trả |
|---|---|---|---|
| `null` | False | 0 | `null` |
| `""` | False | 0 | `null` |
| `"abc"` | False | 0 | `null` |
| `"0"` | True | 0 | `null` |
| `"-2"` | True | -2 | `null` |
| `"007"` | True | 7 | `7` |

Khi chuyển đổi thất bại, `TryParse` ghi 0 vào `id`. Vì vậy chỉ nhìn `id` thì không biết người dùng đã nhập chữ hay số 0. Hãy đọc `parsed` trước. Dòng `"-2"` cho thấy vì sao vẫn cần kiểm tra số dương sau đó.

## Khi bài viết chưa có ngày đăng {#application}

Giả sử bạn đã tìm được bài số 7, tiêu đề `"Razor"`. Tiêu đề là một chuỗi `string`. Ngày đăng có thể còn thiếu vì tác giả đang viết dở. Ta dùng `DateTime?` để lưu một ngày giờ hoặc `null`.

Chạy `dotnet run -- show-date`. Đoán xem giá trị nào sẽ được in trước khi biến `date` có ngày và sau khi bạn gán ngày cho nó.

::sample{id="demo-d02-dates"}

- Lúc đầu `date` là `null`. Câu hỏi `date.HasValue` (“đã có ngày chưa?”) cho kết quả `False`.
- `new DateTime(2026, 3, 5)` tạo ngày 5 tháng 3 năm 2026 theo thứ tự năm, tháng, ngày. Bây giờ `HasValue` là `true`, nên chương trình vào nhánh `if`.
- `date.Value` lấy ngày đang có. `.Year` lấy năm của ngày đó, nên dòng thứ hai in `2026`. Nếu đọc `Value` khi chưa có ngày, chương trình sẽ báo lỗi.

Trong bài tập 2, bạn cần cả ngày thay vì chỉ lấy năm. Hàm `Format` có sẵn trong `Practice.cs` nhận một `DateTime` và tạo chuỗi như `"2026-03-05"`.

## Tự viết hai hàm trong Practice.cs {#exercises}

Mở `Practice.cs`. Mỗi hàm đã có một dòng `return` tạm để chương trình chạy được. **Thay dòng đó** trong vùng có tên bài, giữ nguyên hai dòng chú thích và dấu ngoặc. Lưu file trước mỗi lần kiểm tra.

**Bài 1 · 25 phút.** Đọc `int? ReadId(string? raw)` là “nhận một chuỗi có thể thiếu, trả về một số nguyên hoặc null”. Chạy `dotnet run -- parse` trước khi sửa. Dòng `FAIL · ReadId("007") phải trả 7` là điều dự kiến vì hàm đang trả `null` cho mọi đầu vào.

::exercise{id="ex02-parse"}

**Bài 2 · 30 phút.** Đọc `string Label(DateTime? date)` là “nhận ngày có thể thiếu, luôn trả về chữ”. Kiểm hàm bạn viết bằng `dotnet run -- date`. Tự vẽ hai nhánh trên giấy rồi viết lệnh `return` cho từng nhánh.

::exercise{id="ex02-date"}

## Tự kiểm trong 15 phút {#quiz}

Trước khi chọn đáp án, thử nói thành lời vì sao `"0"` đọc được thành số mà vẫn bị từ chối.

::quiz{id="quiz02"}

## Khi kết quả chưa đúng {#debug}

| Bạn thấy gì? | Việc cần kiểm tra |
|---|---|
| Không tìm thấy project | Mở terminal ở `d02`, nơi có `Lab.csproj` và `Practice.cs`. |
| Sửa xong vẫn thấy `True \| 7` | Bạn vừa chạy ví dụ. Thêm `-- parse` hoặc `-- date` để kiểm hàm mình viết. |
| `ReadId("0")` hoặc `ReadId("-2")` bị báo sai | Xem lại nhánh từ chối các số nhỏ hơn hoặc bằng 0. |
| `Nullable object must have a value` | Tìm dòng đọc `date.Value`. Đảm bảo nhánh thiếu ngày đã trả về `"Draft"` trước dòng đó. |

## Tự giải thích trước khi sang ngày 3 {#summary}

Dành 10 phút cuối để chạy lại cả hai lệnh kiểm tra. Mỗi lệnh cần in `PASS`. Sau đó đóng file và thử kể lại đường đi của `"abc"`, `"0"` và `"007"`. Với ngày đăng, giải thích vì sao cần hỏi `HasValue` trước khi đọc `Value`.

Ở [ngày 3](#/lesson/d03), bạn sẽ dùng `return` để xử lý một lệnh sai rồi tiếp tục nhận lệnh tiếp theo.

Đọc thêm trên Microsoft Learn về [TryParse](https://learn.microsoft.com/en-us/dotnet/api/system.int32.tryparse?view=net-10.0), [ReadLine](https://learn.microsoft.com/en-us/dotnet/api/system.console.readline?view=net-10.0), [kiểu giá trị nullable](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/nullable-value-types) và [chuỗi có thể null](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/null-safety/nullable-reference-types).
