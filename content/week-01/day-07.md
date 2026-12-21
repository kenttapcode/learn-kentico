---
{
  "id": "d07",
  "weekId": "w01",
  "day": 7,
  "kind": "review",
  "title": "Ôn C# và nghiệm thu CLI",
  "minutes": 90,
  "level": "intermediate",
  "prereqIds": [
    "d06"
  ],
  "outcomes": [
    "Thêm, sửa, tìm và liệt kê bài trong cùng một lần chạy.",
    "Kiểm tra số bài và tên cũ sau khi thử thêm trùng mã hoặc sửa thành tên trống."
  ],
  "tags": [
    "Ôn tuần",
    "M01"
  ],
  "sampleIds": [],
  "exerciseIds": [],
  "quizId": "quiz07",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Selecting a collection class",
      "url": "https://learn.microsoft.com/en-us/dotnet/standard/collections/selecting-a-collection-class",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m01",
    "files": [
      "README.md",
      "solution/Article.cs",
      "solution/ArticleStore.cs",
      "solution/EditorCommands.cs",
      "solution/Manager.csproj",
      "solution/Program.cs",
      "starter/Article.cs",
      "starter/ArticleStore.cs",
      "starter/EditorCommands.cs",
      "starter/Manager.csproj",
      "starter/Program.cs"
    ]
  }
}
---

## Ticket tuần 1 {#overview}

Bạn gõ `find 99` để tìm bài, nhưng chương trình báo không nhận ra lệnh. Gõ `list` thì ba bài hiện theo thứ tự 3, 2, 1. Hãy sửa `EditorCommands.cs` để chương trình hiểu các lệnh thêm, sửa, tìm và in danh sách theo thứ tự mã tăng dần.

Dành 10 phút tái hiện, 40 phút sửa và kiểm tra, 15 phút ghi bằng chứng, 15 phút làm quiz rồi 10 phút đối chiếu lời giải. Mở thư mục `d07`. Xem `README.md` để đối chiếu từng lệnh và kết quả.

## Tái hiện và sửa {#exercises}

1. Từ `d07`, chạy `dotnet run --project starter`. Khi thấy tên chương trình, nhập lần lượt `list`, `find 99`, `quit`, mỗi lệnh một dòng. Bạn sẽ thấy mã 3, 2, 1 và thông báo `COMMAND` cho lệnh tìm. `quit` đưa bạn trở về terminal để sửa mã.
2. Mở `starter/EditorCommands.cs`, tìm hàm `Execute`. Tách lệnh bằng `line.Split(' ', 3, StringSplitOptions.RemoveEmptyEntries)`. Với `edit 4 Tin mới`, phần tử `[0]` là `edit`, `[1]` là `4`, `[2]` giữ cả `Tin mới`. Kiểm tra độ dài mảng trước khi đọc từng vị trí. Xử lý `list` trước vì lệnh này không cần mã.
3. Với `find`, `add` và `edit`, dùng `int.TryParse` và kiểm tra mã dương. Dùng `store.Find(id)` để biết đã có bài chưa. Nếu thêm hoặc sửa, kiểm tra tiêu đề trước khi gọi `store.Add(new Article(id, title))` hoặc `Rename` trên bài vừa tìm được. Xem cách báo từng lỗi trong `README.md`.
4. Để sắp danh sách, tạo `var ids = new List<int>();`. Duyệt `foreach (var article in store.All)` và thêm `article.Id` vào `ids`. Gọi `ids.Sort()`, rồi duyệt từng mã và dùng `store.Find` để lấy bài. In mỗi bài theo mẫu `4 | Tin mới` như lệnh tìm.
5. Lưu tệp, chạy lại lệnh khởi động. Nhập bảng bên dưới từ trên xuống trong **cùng một phiên**. Mỗi lần khởi động lại, kho trở về ba bài ban đầu.

## Nghiệm thu M01 {#application}

| Bạn gõ trong chương trình | Kết quả cần thấy |
|---|---|
| `list` | Ba bài theo thứ tự 1, 2, 3 |
| `add 4 Tin mới` rồi `list` | `ADDED` và bốn bài |
| `add 4 Bài khác` rồi `list` | `DUPLICATE`, vẫn bốn bài và tên Tin mới |
| `add 5 Hỏi đáp` | `ADDED` |
| `edit 4 Tin tháng sáu` | `UPDATED` |
| `edit 4` rồi `find 4` | `TITLE`, sau đó vẫn thấy mã 4 và tên Tin tháng sáu |
| `add abc Tin` rồi `find 99` | `ID` rồi `MISSING` |
| `list` rồi `quit` | Năm bài theo thứ tự 1 đến 5, sau đó thoát |

Lưu các lệnh và kết quả. Đếm số dòng bài viết trong hai lần `list` quanh lần thêm trùng. Vì sao từ chối tiêu đề trống trước khi gọi `Rename` lại giúp giữ tên cũ?

## Quiz tuần {#quiz}

::quiz{id="quiz07"}

## Đối chiếu reference {#summary}

Để nguyên terminal chứa transcript. Chạy `dotnet run --project solution` ở terminal khác, nhập cùng dữ liệu và đối chiếu từng dòng. Trong reference, ArticleStore sở hữu Dictionary, EditorCommands phân loại lệnh, Article bảo vệ ID và title. D08 sẽ truyền điều kiện lọc vào nguồn Article.

[Selecting a collection class](https://learn.microsoft.com/en-us/dotnet/standard/collections/selecting-a-collection-class)
