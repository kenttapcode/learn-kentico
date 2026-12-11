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
    "Phân biệt null, sai định dạng và ID hợp lệ trước khi tra cứu.",
    "Tất cả ca sai đều trả null và caller có thể nhận lệnh kế.",
    "Trường hợp thiếu ngày không ném exception."
  ],
  "tags": [
    "C#",
    "Nullable",
    "Validation"
  ],
  "sampleIds": [
    "demo-d02"
  ],
  "exerciseIds": [
    "ex02-parse",
    "ex02-date"
  ],
  "quizId": "quiz02",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Nullable value types",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/nullable-value-types",
      "checkedOn": "2026-12-04"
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

## Bắt đầu buổi học {#overview}

Editor gõ ID trong terminal. Một lần nhấn Enter, chữ “abc” và số 0 dẫn đến ba tình huống khác nhau. Bạn cần xác định khi nào có thể gọi thao tác tìm bài.

Ôn lại [bài ngày 1](#/lesson/d01). Dành 10 phút đầu để tải ZIP, giải nén vào thư mục riêng, mở terminal cạnh global.json và chạy `dotnet run`. Các lab dùng SDK 10.0.401, target net10.0.

## Đọc input có thể thiếu {#theory}

Console.ReadLine trả string? vì luồng có thể kết thúc. Một dòng trống là chuỗi có độ dài 0. int.TryParse trả bool và gán kết quả vào biến out. Khi parse thất bại, biến out bằng 0, vì vậy kiểm bool trước khi dùng giá trị. Sau khi parse thành công còn phải kiểm quy tắc nghiệp vụ ID lớn hơn 0.

Với thời điểm xuất bản, DateTime? biểu diễn cả một giá trị DateTime và trạng thái chưa có ngày. Kiểm HasValue hoặc dùng toán tử ?. trước khi định dạng. Chuỗi tiêu đề có thể nullable ngay ở biên nhập liệu, sau validation domain có thể yêu cầu một string thực sự.

## Liên hệ với JavaScript và TypeScript {#comparison}

Number("") trong JS bằng 0. int.TryParse("") trả false. Nullability của tham chiếu C# giúp compiler phát hiện đường đi có thể dereference null. int? còn mang trạng thái thiếu giá trị khi chương trình chạy.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d02"}

Đọc cụm `string? raw` là “chuỗi nhập vào có thể thiếu”. `int.TryParse(raw, out int id)` làm hai việc. Giá trị trả về cho biết có đọc được một số hay chưa. Từ khóa `out` cho phép thao tác đó ghi số vừa đọc vào biến `id`. Với "007", kết quả là True và 7. Thay raw bằng "abc" rồi bằng "0". Cả hai cho id bằng 0 nhưng chỉ lần thứ hai có parsed bằng True.

Với ngày, `DateTime?` cho phép cất một ngày hoặc null. Thử đọc điều kiện `if (!date.HasValue)` thành “nếu chưa có ngày”. Chỉ đọc `date.Value` sau khi điều kiện này đã bị loại. Hàm Format trong starter lo việc in năm, tháng và ngày.

## Áp dụng vào Article Manager {#application}

Chỉ đưa ID đã kiểm tra vào Dictionary của Article Manager. Ngày publish thiếu nên hiển thị “Draft” để editor tránh nhầm với ngày đầu tiên của kiểu DateTime.

## Viết và kiểm tra trong IDE {#exercises}

Mở Practice.cs. Với mỗi bài, chỉ sửa các dòng bên trong cặp chú thích mang tên bài. Chữ ký hàm, lớp và chương trình kiểm tra đã có sẵn. Dành 20 phút cho `parse` rồi 35 phút cho `date`. Sau mỗi lần sửa, chạy `dotnet run -- parse` hoặc `dotnet run -- date` tương ứng.

::exercise{id="ex02-parse"}

::exercise{id="ex02-date"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz02"}

## Chẩn đoán và sửa lỗi {#debug}

Đặt breakpoint ngay sau TryParse, quan sát đồng thời raw, parsed và id. Nếu ID sai vẫn đi vào lookup, tìm nhánh chỉ xét id hoặc đang bỏ qua kết quả bool. Với ngày, kiểm HasValue trước khi gọi Value.

## Ghi nhớ và tự kiểm {#summary}

Dùng `int.TryParse(raw, out int id)` tại biên. Kiểm `id > 0` sau parse. Dùng `DateTime?` cho ngày được phép thiếu. Ghi một dòng transcript cho từng input trống, chữ, số 0 và ID 7.

[Nullable value types](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/nullable-value-types)
