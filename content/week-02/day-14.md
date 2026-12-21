---
{
  "id": "d14",
  "weekId": "w02",
  "day": 14,
  "kind": "review",
  "title": "Ôn truy vấn và kiến trúc",
  "minutes": 90,
  "level": "intermediate",
  "prereqIds": [
    "d13"
  ],
  "outcomes": [
    "Kiểm tra hai trang liên tiếp khi hai bài cùng điểm và một bài còn là bản nháp.",
    "Dùng kho mô phỏng để kiểm tra tín hiệu hủy có tới nơi đang chờ đọc hay không."
  ],
  "tags": [
    "Ôn tuần",
    "M02"
  ],
  "sampleIds": [],
  "exerciseIds": [],
  "quizId": "quiz14",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Standard query operators",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/linq/standard-query-operators/",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m02",
    "files": [
      "README.md",
      "solution/Checks/Checks.csproj",
      "solution/Checks/ListingTests.cs",
      "solution/Cli/Cli.csproj",
      "solution/Cli/EditorCommands.cs",
      "solution/Cli/Program.cs",
      "solution/Corporate.slnx",
      "solution/Domain/Article.cs",
      "solution/Domain/ArticleStore.cs",
      "solution/Domain/Domain.csproj",
      "solution/Services/ArticleService.cs",
      "solution/Services/IArticleRepository.cs",
      "solution/Services/Services.csproj",
      "starter-tests/Checks.csproj",
      "starter/Article.cs",
      "starter/ArticleService.cs",
      "starter/ArticleStore.cs",
      "starter/EditorCommands.cs",
      "starter/IArticleRepository.cs",
      "starter/Manager.csproj",
      "starter/Program.cs"
    ]
  }
}
---

## Ticket tuần 2 {#overview}

Hai bài cùng điểm nhưng Routing lại đứng trước Razor, dù mã của Razor nhỏ hơn. Khi bạn yêu cầu hủy, chương trình vẫn đợi kho đọc xong. Hãy dùng hai phép kiểm tra có sẵn để tìm và sửa từng lỗi trong `ArticleService`.

Dành 10 phút tái hiện, 40 phút sửa và kiểm tra, 15 phút ghi bằng chứng, 15 phút làm quiz rồi 10 phút đối chiếu lời giải. Mở thư mục `d14`. Xem `README.md` để đối chiếu từng lệnh và kết quả.

## Tái hiện và sửa {#exercises}

1. Từ `d14`, chạy `dotnet run --project starter`. Nhập từng dòng `page 1 1`, `page 2 1`, `cancel 1 2`, rồi `quit`. Trong `page 2 1`, số 2 là trang cần đọc, số 1 là số bài mỗi trang. Ghi lại mã của hai trang và thông báo khi hủy.
2. Khi đã về terminal, chạy `dotnet test starter-tests/Checks.csproj`. Tìm tên hai phép kiểm tra đang lỗi trong bảng dưới. Mở `starter/ArticleService.cs` và sửa từng lỗi trong `PageAsync`. Chạy lại bộ kiểm tra sau mỗi lần sửa.

| Phép kiểm tra | Quan sát và cách lần lỗi |
|---|---|
| `ListingFiltersBeforeStablePaging` | Hai bài cùng Rank đang giữ thứ tự đầu vào 3, 1. Hãy thêm tiêu chí phụ theo mã tăng dần sau `OrderByDescending` và trước `Skip`. |
| `CancelsPendingRepositoryRead` | `ReadAsync(CancellationToken.None)` bỏ mất tín hiệu hủy. Hãy chuyển `token` của `PageAsync` cho kho ngay khi gọi đọc. |

3. Chạy lại chương trình, thử hai trang cũ và thêm `page 1 2 RAZ`. Vì sao trước khi sửa bạn có thể đã thấy `CANCELED`? Hàm có kiểm tra tín hiệu sau khi đọc xong. Phép kiểm tra thứ hai mới xác nhận kho có thể dừng ngay **trong lúc chờ**.

## Nghiệm thu M02 {#application}

- Trên dữ liệu của chương trình, lần lượt thấy `1 | Razor`, `3 | Routing`. Từ khóa `RAZ` chỉ cho Razor. Bản nháp 2 không xuất hiện.
- Trong bộ kiểm tra, kho mô phỏng (fake) còn có bài 7 được ưu tiên cao. Trang đầu lấy hai bài phải cho 7, 1. Bạn không cần thêm bài 7 vào chương trình.
- Hai phép kiểm tra chuyển sang đạt. `cancel 1 2` vẫn in `CANCELED` và `list` vẫn hoạt động.

Lưu kết quả trước và sau khi sửa. Tìm dòng `ToArray()` và chỉ ra lúc dãy đã sắp được đọc thành mảng để trả cho nơi gọi.

## Quiz tuần {#quiz}

::quiz{id="quiz14"}

## Đối chiếu reference {#summary}

Chạy `dotnet build solution/Corporate.slnx`, `dotnet test solution/Corporate.slnx` và `dotnet run --project solution/Cli`. So thứ tự ID trên cùng seed và đường phụ thuộc giữa các project. Reference giữ nguyên contract và lệnh editor, đưa query vào Services và cấu hình DI ở Cli.

[Standard query operators](https://learn.microsoft.com/en-us/dotnet/csharp/linq/standard-query-operators/)
