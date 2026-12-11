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
    "So output của query và snapshot sau khi thêm item. Trả hai trang liên tiếp không trùng ID.",
    "Việc thêm bản ghi vào nguồn sau khi gọi không đổi snapshot.",
    "Trang ngoài phạm vi rỗng, ID không lặp và draft không xuất hiện."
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

Listing có thể thay đổi giữa lúc editor dựng truy vấn và lúc visitor mở trang. Hôm nay bạn dự đoán dữ liệu nhìn thấy ở từng thời điểm và phân trang trên thứ tự ổn định.

Ôn lại [bài ngày 9](#/lesson/d09). Dành 10 phút đầu để tải ZIP, giải nén vào thư mục riêng, mở terminal cạnh global.json và chạy `dotnet run`. Các lab dùng SDK 10.0.401, target net10.0.

## Từ mô tả truy vấn tới snapshot {#theory}

Với IEnumerable, Where thường chỉ giữ nguồn và predicate cho đến lúc có người duyệt. ToArray và ToList buộc duyệt ngay và lưu phần tử vào collection mới. Nếu phần tử là object có thể sửa, snapshot giữ tham chiếu đến object đó. Nó không tự deep clone. Khi duyệt toàn bộ một dãy đã OrderBy, bước sắp xếp cần xét các phần tử đầu vào trước khi trả dãy theo thứ tự.

`IQueryable<T>` còn mang expression tree và provider. Queryable.Where ghi lại biểu thức. Khi thực thi, provider quyết định dịch được phần nào, chẳng hạn EF Core trên SQL Server thường dịch điều kiện và paging sang SQL. List.AsQueryable dùng provider trong bộ nhớ, nên output đúng chưa cho biết SQL có được dịch. Hai biểu thức có thể cùng viết `rows.Where(a => a.Published)` nhưng đi qua overload khác nhau. Với `IEnumerable<Article>`, overload Enumerable nhận delegate để gọi trên từng hàng. Với `IQueryable<Article>`, overload Queryable nhận expression tree chứa phép đọc Published. Trong tuần 4, thử cùng biểu thức với EF Core, xem SQL trước khi chạy và so lại tập kết quả trên SQL Server.

## Liên hệ với JavaScript và TypeScript {#comparison}

filter trên JS Array tạo array mới ngay. Trong lab, biến query mô tả lần duyệt tương lai. ToArray gần hơn với thời điểm chốt kết quả mà bạn quen thấy sau một chuỗi array methods.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d10"}

Dừng sau ToArray và thêm breakpoint trước mỗi WriteLine. Ở lần đầu string.Join duyệt lại nguồn đã thêm 4. Ở lần sau nó duyệt mảng đã được tạo trước đó.

## Áp dụng vào Article Manager {#application}

Sắp Rank giảm dần rồi Id tăng dần trước khi phân trang. Nếu chỉ sắp theo Rank, hai bài hòa điểm có thể đổi chỗ giữa hai lần đọc ở nguồn khác. Chọn page bắt đầu từ 1 và kiểm page size dương.

## Viết và kiểm tra trong IDE {#exercises}

Mở Practice.cs. Với mỗi bài, chỉ sửa các dòng bên trong cặp chú thích mang tên bài. Chữ ký hàm, lớp và chương trình kiểm tra đã có sẵn. Dành 20 phút cho `freeze` rồi 35 phút cho `page`. Sau mỗi lần sửa, chạy `dotnet run -- freeze` hoặc `dotnet run -- page` tương ứng.

Đánh số phần tử sau bước sort. Trang 1 với size 2 bỏ qua 0 phần tử và lấy 2. Trang 2 bỏ qua 2. Khi rank bằng nhau, xếp ID tăng để cùng một phần tử luôn nằm ở cùng vị trí.

::exercise{id="ex10-freeze"}

::exercise{id="ex10-page"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz10"}

## Chẩn đoán và sửa lỗi {#debug}

Nếu page 1 trùng page 2, ghi lại dãy ID sau sort nhưng trước Skip. Nếu page 1 đã mất phần tử đầu, kiểm công thức offset. Nếu “snapshot” đổi khi thêm record, xem biến đang giữ query hay mảng.

## Ghi nhớ và tự kiểm {#summary}

`Where` mô tả, `ToArray` thực thi, `Skip((page - 1) * size).Take(size)` cắt dãy sau sort. Ghi rõ provider và vị trí materialization trước khi giải thích chi phí.

[Deferred execution and lazy evaluation](https://learn.microsoft.com/en-us/dotnet/standard/linq/deferred-execution-lazy-evaluation)
