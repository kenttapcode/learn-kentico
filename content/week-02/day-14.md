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
    "Trả trang không có draft, ổn định khi rank trùng và thay được nguồn bằng fake.",
    "Truyền đúng token từ CLI đến repository và quan sát request đang chờ chuyển sang canceled."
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

Visitor thấy Routing trước Razor khi hai bài cùng rank. Một lần hủy vẫn để repository tiếp tục chờ. Bản starter giữ các lệnh M01 và ghép các phần đã học từ D08–D13. Hãy tái hiện hai lỗi trong ArticleService, sửa chúng rồi giải thích đường gọi từ page đến repository.

Dành 10 phút tái hiện, 40 phút sửa và test, 15 phút ghi bằng chứng, 15 phút làm quiz rồi 10 phút đối chiếu lời giải. Tải ZIP ở đầu bài và mở terminal cạnh global.json. README.md có transcript theo từng lệnh.

## Tái hiện và sửa {#exercises}

Tự thêm một bài public có cùng Rank nhưng ID mới trong bản sao dữ liệu. Dự đoán vị trí ở biên hai trang, chạy kiểm rồi ghi token mà repository nhận trong lượt bị hủy.

1. Chạy `dotnet run --project starter`. Gõ page 1 1, page 2 1 và cancel 1 2. Dù CLI cuối cùng có thể in CANCELED, cần kiểm token mà repository thật sự nhận.
2. Chạy `dotnet test starter-tests/Checks.csproj`. Đọc assertion của ListingFiltersBeforeStablePaging và CancelsPendingRepositoryRead. Đặt breakpoint trong PageAsync ở lời gọi ReadAsync và bước sắp xếp.
3. Trong starter/ArticleService.cs, truyền token của caller và bổ sung khóa phụ theo Id. Chạy lại bộ test rồi thử page 1 3 RAZ, page 0 1 và edit 3 Routing mới.
4. Trước khi mở reference, vẽ CLI → ArticleService → IArticleRepository → bộ nhớ. Đánh dấu điểm await và ToArray. Giải thích vì sao test dùng provider hoặc collection trong bộ nhớ chưa xác minh SQL.

## Nghiệm thu M02 {#application}

- Draft ID 2 bị loại ngay cả khi rank của nó cao nhất. Từ khóa RAZ khớp Razor.
- Với seed thật và size 1, trang 1 là ID 1, trang 2 là ID 3. Với fake thêm ID 7 rank 20, trang đầu size 2 là 7,1.
- Fake nhận đúng token và task đang đợi kết thúc sau Cancel.
- Thay implementation bằng constructor trong test, giữ nguyên lệnh tạo/sửa/tìm của M01.

Nộp kết quả hai test trước/sau, output hai trang và một đoạn giải thích nơi materialize. Ghi nơi sẽ nối MVC controller vào service ở tuần 3.

## Quiz tuần {#quiz}

::quiz{id="quiz14"}

## Đối chiếu reference {#summary}

Chạy `dotnet build solution/Corporate.slnx`, `dotnet test solution/Corporate.slnx` và `dotnet run --project solution/Cli`. So thứ tự ID trên cùng seed và đường phụ thuộc giữa các project. Reference giữ nguyên contract và lệnh editor, đưa query vào Services và cấu hình DI ở Cli.

[Standard query operators](https://learn.microsoft.com/en-us/dotnet/csharp/linq/standard-query-operators/)
