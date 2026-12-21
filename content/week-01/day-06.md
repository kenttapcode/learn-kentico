---
{
  "id": "d06",
  "weekId": "w01",
  "day": 6,
  "kind": "lesson",
  "title": "Array, List, Dictionary và generic",
  "minutes": 120,
  "level": "basic",
  "prereqIds": [
    "d05"
  ],
  "outcomes": [
    "Tạo hai bài, sửa tên một bài và thử tìm mã chưa có trong kho.",
    "Giữ nguyên số bài khi sửa một mã không tồn tại.",
    "Liệt kê hai mã theo thứ tự tăng dần từ cùng một kho."
  ],
  "tags": [
    "C#",
    "Collection",
    "Generic"
  ],
  "sampleIds": [
    "demo-d06"
  ],
  "exerciseIds": [
    "ex06-find",
    "ex06-store"
  ],
  "quizId": "quiz06",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Selecting a collection class",
      "url": "https://learn.microsoft.com/en-us/dotnet/standard/collections/selecting-a-collection-class",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m01/day-06",
    "files": [
      "Lab.csproj",
      "Practice.cs",
      "Program.cs"
    ]
  }
}
---

## Bắt đầu buổi học {#overview}

Trong kho đã có bài số 1 tên “Razor”. Một người thử tạo thêm bài số 1 tên “Draft”. Ta cần từ chối lần tạo trùng, giữ “Razor” và vẫn đếm đúng một bài. Nếu họ chọn sửa bài, ta mới cho phép thay tên.

Ôn lại [bài ngày 5](#/lesson/d05). Dành 10 phút mở thư mục `d06`, chạy `dotnet run` và đối chiếu với [ví dụ](#examples).

## Chọn cách lưu bài theo việc cần làm {#theory}

Một **collection** là nơi chứa nhiều phần tử. Chọn cách lưu tùy vào việc bạn thường làm với dữ liệu.

| Việc cần làm | Kiểu dữ liệu | Ví dụ |
|---|---|---|
| Giữ một số vị trí cố định | Mảng `int[]` | Ba mã ban đầu |
| Thêm dần vào cuối danh sách | `List<int>` | Các mã cần in ra |
| Tìm tiêu đề theo mã duy nhất | `Dictionary<int, string>` | Khóa 1 ứng với giá trị “Razor” |

Trong `List<T>`, chữ `T` là chỗ điền kiểu phần tử. Điền `int` thì mỗi lần gọi `Add` phải đưa vào một số nguyên. Với `Dictionary<TKey, TValue>`, ta điền hai kiểu theo thứ tự **khóa rồi giá trị**. `IEnumerable<T>` chỉ yêu cầu có thể duyệt bằng `foreach`. Khi nhận kiểu này, bạn chưa thể giả định có hàm thêm hay có thể đọc bằng chỉ số.

Trong kho tên bài, `titles[1]` nghĩa là giá trị ở **khóa 1**. Dùng `TryAdd` khi tạo. Để đọc một khóa có thể thiếu, dùng `TryGetValue`. Giống `TryParse` ở [ngày 2](#/lesson/d02?section=examples), bạn nhận một kết quả đúng/sai và lấy dữ liệu qua `out`.

## Liên hệ với JavaScript và TypeScript {#comparison}

Dictionary gần với Map hơn object của JS. Trong C# kiểu key và value được kiểm. Với JavaScript Map.set và với indexer của Dictionary, lần ghi sau có thể thay giá trị cũ, nên lệnh create cần thao tác kiểm trùng.

## Đọc và chạy ví dụ {#examples}

Dự đoán ba thứ trước khi chạy. Thêm có thành công không? Sau đó khóa 1 chứa chữ nào? Kho có bao nhiêu phần tử?

::sample{id="demo-d06"}

Dòng đầu đã đặt “Razor” ở khóa 1. Vì thế `TryAdd` trả `False`, giá trị cũ vẫn là “Razor” và `Count` vẫn bằng 1. Nếu thay cả dòng thứ hai bằng `titles[1] = "Draft";`, hãy bỏ cả phần `{added} |` trong dòng in vì biến đó không còn. Chạy lại sẽ thấy `Draft | 1`.

Phép gán cũng tạo thêm khóa nếu khóa chưa tồn tại. Vì vậy khi viết chức năng **sửa**, hãy kiểm tra khóa bằng `ContainsKey` trước khi gán.

## Áp dụng vào Article Manager {#application}

Bạn tìm mã 99 trong kho chỉ có các mã 1, 2, 3. Đọc thẳng `rows[99]` sẽ báo lỗi. Với `rows.TryGetValue(99, out var title)`, kết quả là `false`, nên nhánh tiếp theo có thể trả `MISSING`.

Khi **ghi** thì có một bất ngờ khác. `rows[99] = "Tin mới"` sẽ tạo luôn khóa 99 nếu chưa có. Lệnh sửa chỉ được đụng đến bài đã tồn tại. Hãy dùng `rows.ContainsKey(id)` để quyết định có được gán hay không.

## Viết và kiểm tra trong IDE {#exercises}

Mở `Practice.cs`. Chỉ sửa phần nằm giữa hai dòng chú thích của từng bài. Lưu file rồi chạy lệnh tương ứng. Mỗi lệnh sẽ in `PASS` khi bạn làm đúng. Nếu chạy trước khi sửa, bạn sẽ thấy lỗi vì phần code ban đầu chưa hoàn chỉnh.

1. **20 phút** · Tìm `// find`, sửa rồi chạy `dotnet run -- find`.
2. **35 phút** · Tìm `// store`, sửa rồi chạy `dotnet run -- store`.

Trong bài `store`, hai hàm `Create` và `ListIds` đã có sẵn. Bạn chỉ cần hoàn thiện `Edit`.

::exercise{id="ex06-find"}

::exercise{id="ex06-store"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz06"}

## Chẩn đoán và sửa lỗi {#debug}

Nếu find ID thiếu ném KeyNotFoundException, xem nơi đọc indexer. Nếu list có thêm bản ghi sau edit, so Count ngay trước và sau nhánh update và xác nhận đang dùng đúng key.

## Ghi nhớ và tự kiểm {#summary}

Chọn array khi độ dài cố định, List cho chuỗi có thứ tự, Dictionary cho lookup bằng khóa. Dùng TryAdd khi tạo và TryGetValue khi đọc.

[Selecting a collection class](https://learn.microsoft.com/en-us/dotnet/standard/collections/selecting-a-collection-class)
