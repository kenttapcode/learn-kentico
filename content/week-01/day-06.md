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
    "Tạo hai bài, cập nhật một bài và xử lý lookup thiếu trong cùng kho.",
    "Khóa vắng được xử lý và Count không đổi.",
    "Các thao tác liên tiếp dùng chung instance và ListIds trả đúng hai ID theo thứ tự."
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

Tạo bài đòi kiểm trùng ID, còn list đòi duyệt nhiều bản ghi. Bạn sẽ dùng một kho dữ liệu làm nguồn chung để hai lệnh luôn thấy cùng trạng thái.

Ôn lại [bài ngày 5](#/lesson/d05). Dành 10 phút đầu để tải ZIP, giải nén vào thư mục riêng, mở terminal cạnh global.json và chạy `dotnet run`. Các lab dùng SDK 10.0.401, target net10.0.

## Chọn collection cho kho bài {#theory}

Array cố định độ dài khi tạo. `List<T>` tăng số phần tử và giữ thứ tự chèn. `Dictionary<TKey,TValue>` tổ chức giá trị theo khóa duy nhất. TryAdd trả false cho khóa đã có, còn indexer khi gán có thể thay một giá trị cũ. TryGetValue cho phép xử lý khóa thiếu bằng nhánh bình thường.

T trong `List<T>` là tham số kiểu. Khi chọn `List<Article>`, compiler kiểm kiểu của mọi lần Add và khi đọc lại. `IEnumerable<T>` chỉ cam kết có thể duyệt, nên caller không thể dựa vào Add hay indexer qua hợp đồng này. Nếu UI yêu cầu thứ tự cụ thể, hãy định nghĩa thứ tự đó trong code.

## Liên hệ với JavaScript và TypeScript {#comparison}

Dictionary gần với Map hơn object của JS. Trong C# kiểu key và value được kiểm. Với JavaScript Map.set và với indexer của Dictionary, lần ghi sau có thể thay giá trị cũ, nên lệnh create cần thao tác kiểm trùng.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d06"}

Thử đổi TryAdd thành phép gán indexer rồi in lại title và Count. Số lượng bằng nhau ở hai cách nhưng nội dung bản ghi thay đổi.

## Áp dụng vào Article Manager {#application}

Dùng ID làm khóa xuyên suốt vòng menu. Một lần rename thay value tại khóa cũ. D07 ghép validation, formatter và kho này vào CLI rồi chạy một transcript từ terminal mới.

## Viết và kiểm tra trong IDE {#exercises}

Mở Practice.cs. Với mỗi bài, chỉ sửa các dòng bên trong cặp chú thích mang tên bài. Chữ ký hàm, lớp và chương trình kiểm tra đã có sẵn. Dành 20 phút cho `find` rồi 35 phút cho `store`. Sau mỗi lần sửa, chạy `dotnet run -- find` hoặc `dotnet run -- store` tương ứng.

Lập bảng hai cột ID và title trên giấy. Thêm khóa 3, thử thêm lại khóa 3, rồi sửa title tại khóa đó. Dự đoán Count sau từng bước trước khi chạy. Trong bài store, Create và ListIds đã có sẵn.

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
