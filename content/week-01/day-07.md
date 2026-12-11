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
    "Thực hiện add, edit, find và list trong cùng phiên.",
    "Từ chối input sai, giữ ID, số lượng và tiêu đề cũ sau lỗi."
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

Editor nhập “find 99” nhưng CLI báo COMMAND, còn danh sách in theo thứ tự 3, 2, 1. Khôi phục các lệnh editor và thứ tự ID tăng dần. Dùng kiến thức D01–D06 để hoàn thiện EditorCommands.cs trên dữ liệu mới mỗi lần chạy.

Dành 10 phút tái hiện, 40 phút sửa và test, 15 phút ghi bằng chứng, 15 phút làm quiz rồi 10 phút đối chiếu lời giải. Tải ZIP ở đầu bài và mở terminal cạnh global.json. README.md có transcript theo từng lệnh.

## Tái hiện và sửa {#exercises}

Tự tạo ID 17 với tên Tin mới, thử tạo trùng, đổi thành Tin tháng sáu và tìm ID 17. Ghi lại một dòng chứng minh kho vẫn chỉ có một bản ghi mang ID này.

1. Chạy `dotnet run --project starter`. Gõ list, find 99 và quit. Ghi lại hai khác biệt so với README.
2. Trong EditorCommands.Execute, chia dòng thành tối đa ba phần để giữ cả title. Kiểm ID bằng TryParse, từ chối title trống trước khi ghi. Dùng Find và Add của ArticleStore. Đổi title bằng Article.Rename.
3. Khi list, duyệt các ID tăng dần. Nếu chưa quen LINQ, chép key vào `List<int>`, gọi Sort rồi tìm bài theo key. Dùng lại một format cho find và list.
4. Chạy lại từ terminal mới. Tạo hai bài, sửa một bài, thử input sai và ghi số dòng cuối. Đặt breakpoint ở TryParse để giải thích vì sao không có bài mới sau lỗi.

## Nghiệm thu M01 {#application}

- Thêm ID 4 và 5, từ chối ID trùng và input chữ.
- Sửa title của ID 4 giữ nguyên ID. Title trống bị từ chối và tên cũ còn nguyên.
- Tìm 99 trả MISSING và phiên tiếp tục xử lý lệnh đúng.
- List cuối có năm dòng vì seed có ba bài và hai lần tạo thành công.

Nộp transcript gồm input, output và Count trước/sau lần add trùng. Viết hai câu giải thích lựa chọn Dictionary và cách bảo vệ title.

## Quiz tuần {#quiz}

::quiz{id="quiz07"}

## Đối chiếu reference {#summary}

Để nguyên terminal chứa transcript. Chạy `dotnet run --project solution` ở terminal khác, nhập cùng dữ liệu và đối chiếu từng dòng. Trong reference, ArticleStore sở hữu Dictionary, EditorCommands phân loại lệnh, Article bảo vệ ID và title. D08 sẽ truyền điều kiện lọc vào nguồn Article.

[Selecting a collection class](https://learn.microsoft.com/en-us/dotnet/standard/collections/selecting-a-collection-class)
