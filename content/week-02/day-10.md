---
{
  "id": "d10",
  "weekId": "w02",
  "day": 10,
  "kind": "lesson",
  "title": "Deferred execution, IEnumerable và IQueryable",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d09"
  ],
  "outcomes": [
    "So kết quả truy vấn với bản đã lưu sau khi thêm một bài.",
    "Giải thích vì sao mảng mã đã tạo không tự có thêm mã mới.",
    "Lấy hai trang không trùng mã và trả danh sách rỗng khi đã hết bài."
  ],
  "tags": [
    "LINQ",
    "IQueryable",
    "Phân trang"
  ],
  "sampleIds": [
    "demo-d10"
  ],
  "exerciseIds": [
    "ex10-freeze",
    "ex10-page"
  ],
  "quizId": "quiz10",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Deferred execution and lazy evaluation",
      "url": "https://learn.microsoft.com/en-us/dotnet/standard/linq/deferred-execution-lazy-evaluation",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m02/day-10",
    "files": [
      "Lab.csproj",
      "Practice.cs",
      "Program.cs",
      "Article.cs"
    ]
  }
}
---

## Bắt đầu buổi học {#overview}

Danh sách mã bài đang là 3, 1. Bạn chọn các mã lớn hơn 1 rồi thêm mã 4 vào danh sách gốc. Lúc in ra, bạn sẽ thấy một mã hay hai mã? Câu trả lời phụ thuộc vào thời điểm bạn lấy kết quả.

Ôn lại [bài ngày 9](#/lesson/d09). Dành 10 phút mở thư mục `d10`, chạy `dotnet run` và đối chiếu với [ví dụ](#examples).

## Khi nào danh sách kết quả được tạo? {#theory}

`IEnumerable<int>` cho phép duyệt từng số. Trong ví dụ, `Where` ghi lại nguồn và quy tắc chọn số. Chương trình đợi đến lúc bạn duyệt mới áp dụng điều kiện. Cách làm này gọi là **thực thi trì hoãn** (deferred execution).

Gọi `ToArray()` hoặc `ToList()` sẽ duyệt ngay để lưu kết quả tại thời điểm đó (**snapshot**). Nếu các phần tử là đối tượng, bạn vẫn có thể thấy thay đổi bên trong từng đối tượng vì mảng chỉ giữ các tham chiếu. Khi sắp xếp toàn bộ dãy bằng `OrderBy`, chương trình cần xét hết dữ liệu trước khi trả ra dãy đã sắp.

Ở bài tập phân trang, bạn còn gặp `IQueryable<T>`. Cùng viết `rows.Where(a => a.Published)`, cơ chế phụ thuộc vào kiểu của `rows`.

| Kiểu nguồn | Bước tiếp theo |
|---|---|
| `IEnumerable<Article>` | Gọi hàm điều kiện trên từng bài khi duyệt. |
| `IQueryable<Article>` | Lưu điều kiện thành một cấu trúc mô tả phép tính (expression tree) để bộ xử lý truy vấn (provider) thực thi. |

Lab dùng `AsQueryable()` trên danh sách trong bộ nhớ. Ở tuần 4 ta mới thử một provider chuyển truy vấn sang SQL và kiểm tra câu lệnh được tạo.

## Liên hệ với JavaScript và TypeScript {#comparison}

filter trên JS Array tạo array mới ngay. Trong lab, biến query mô tả lần duyệt tương lai. ToArray gần hơn với thời điểm chốt kết quả mà bạn quen thấy sau một chuỗi array methods.

## Đọc và chạy ví dụ {#examples}

Hãy đánh dấu vị trí của `ToArray()` so với `Add(4)`. Sau đó dự đoán hai dòng mà `WriteLine` sẽ in.

::sample{id="demo-d10"}

1. Trước khi thêm 4, `snapshot` đã giữ mảng gồm số 3.
2. Sau khi thêm 4, nguồn có 3, 1, 4. Lần in đầu dùng `string.Join` để duyệt `query`, lấy các số lớn hơn 1 rồi nối chúng bằng dấu phẩy. Kết quả là `3,4`.
3. Lần in sau duyệt mảng đã lưu nên chỉ có `3`. Thử chuyển dòng `ids.Add(4);` lên ngay trước dòng tạo `snapshot`. Hai dòng sẽ cùng in `3,4`.

## Áp dụng vào Article Manager {#application}

Sau khi lọc và sắp, giả sử còn ba mã `7, 1, 3`. Mỗi trang lấy hai bài. `Skip` bỏ qua một số bài đầu, `Take` lấy tối đa số bài tiếp theo.

| Trang | Số bài bỏ qua `(page - 1) * size` | Mã được lấy |
|---|---|---|
| 1 | 0 | 7, 1 |
| 2 | 2 | 3 |
| 3 | 4 | Rỗng |

Trang 0 là dữ liệu sai, khác với trang 3 hợp lệ nhưng đã hết bài. Dùng `ArgumentOutOfRangeException.ThrowIfLessThan(page, 1)` và kiểm tra `size` tương tự. `checked(...)` giúp phát hiện khi phép nhân vượt phạm vi của `int`.

## Viết và kiểm tra trong IDE {#exercises}

Mở `Practice.cs`. Chỉ sửa phần nằm giữa hai dòng chú thích của từng bài. Lưu file rồi chạy lệnh tương ứng. Mỗi lệnh sẽ in `PASS` khi bạn làm đúng. Nếu chạy trước khi sửa, bạn sẽ thấy lỗi vì phần code ban đầu chưa hoàn chỉnh.

1. **20 phút** · Tìm `// freeze`, sửa rồi chạy `dotnet run -- freeze`.
2. **35 phút** · Tìm `// page`, sửa rồi chạy `dotnet run -- page`.

Đánh số phần tử sau bước sort. Trang 1 với size 2 bỏ qua 0 phần tử và lấy 2. Trang 2 bỏ qua 2. Khi rank bằng nhau, xếp ID tăng để cùng một phần tử luôn nằm ở cùng vị trí.

::exercise{id="ex10-freeze"}

::exercise{id="ex10-page"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz10"}

## Chẩn đoán và sửa lỗi {#debug}

Nếu page 1 trùng page 2, ghi lại dãy ID sau sort nhưng trước Skip. Nếu page 1 đã mất phần tử đầu, kiểm công thức offset. Nếu “snapshot” đổi khi thêm record, xem biến đang giữ query hay mảng.

## Ghi nhớ và tự kiểm {#summary}

`Where` đặt điều kiện lọc. Sắp xếp trước khi cắt trang bằng `Skip` và `Take`. `ToArray()` duyệt và chốt kết quả. Nếu gọi `ToArray()` trước khi phân trang, bạn đã yêu cầu lấy cả dãy.

[Deferred execution and lazy evaluation](https://learn.microsoft.com/en-us/dotnet/standard/linq/deferred-execution-lazy-evaluation)
