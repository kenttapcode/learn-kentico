---
{
  "id": "d08",
  "weekId": "w02",
  "day": 8,
  "kind": "lesson",
  "title": "Lambda, delegate và extension method",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d07"
  ],
  "outcomes": [
    "Dùng một vòng lặp với hai điều kiện lọc và dự đoán các mã được giữ lại.",
    "Chọn khi nào được phép hiện cả bản nháp.",
    "Xử lý được cả danh sách không có bài nào."
  ],
  "tags": [
    "C#",
    "Delegate",
    "Lambda"
  ],
  "sampleIds": [
    "demo-d08"
  ],
  "exerciseIds": [
    "ex08-policy",
    "ex08-keep"
  ],
  "quizId": "quiz08",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Work with delegates",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/delegates/",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m02/day-08",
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

Có hai bài viết. Bài số 2 đang là bản nháp, bài số 3 đã đăng. Người đọc chỉ được thấy bài 3, còn người biên tập cần thấy cả hai. Ta sẽ viết một vòng lặp và thay điều kiện chọn bài tùy người xem.

Ôn lại [bài ngày 7](#/lesson/d07). Dành 10 phút mở thư mục `d08`, chạy `dotnet run` và đối chiếu với [ví dụ](#examples).

## Truyền điều kiện chọn bài vào một hàm {#theory}

Bắt đầu với một bài tên `article`. Giá trị `article.Published` trả lời câu hỏi “bài này đã đăng chưa?”. Viết `article => article.Published` là tạo một hàm ngắn, gọi là **lambda**. Bên trái mũi tên là tham số, bên phải là kết quả cho tham số đó.

- `Func<Article, bool>` mô tả kiểu của hàm. Hãy đọc là “nhận một Article và trả về đúng hoặc sai”. Trong C#, kiểu dùng để giữ và gọi hàm như thế này gọi là **delegate**.
- Khi dùng hàm đúng/sai để quyết định có giữ một bài hay không, ta gọi nó là điều kiện lọc (**predicate**). `visible` là tên hàm trong ví dụ. `visible(article)` mới là lúc kiểm tra một bài cụ thể.
- Trong `Practice.cs`, `Keep` nhận danh sách và điều kiện lọc. Từ khóa `this` ở tham số đầu cho phép viết `rows.Keep(test)` thay cho `Filters.Keep(rows, test)`. Đây là **phương thức mở rộng** (extension method). Cả hai cách đều chạy cùng vòng lặp và tạo danh sách mới ngay lúc gọi.

## Liên hệ với JavaScript và TypeScript {#comparison}

Callback của Array.filter nhận một phần tử và trả giá trị dùng để xét giữ lại. Với `Func<Article,bool>`, compiler yêu cầu đúng bool. Viết a => a.Title sẽ bị lỗi kiểu thay vì tự chuyển chuỗi thành truthy.

## Đọc và chạy ví dụ {#examples}

Đọc hai lần gọi `visible`. Trong `new Article(2, false)`, số 2 là mã bài, còn `false` cho biết bài chưa đăng.

::sample{id="demo-d08"}

Lần đầu, `article.Published` là `false`, nên dòng đầu in `False`. Lần thứ hai, bài 3 đã đăng nên dòng sau in `True`. Thử đổi biểu thức bên phải mũi tên thành `article.Id == 2`. Lúc này hai dòng đảo ngược vì điều kiện đã chuyển sang hỏi “đây có phải bài 2 không?”.

Trong bài tập, nếu `includeDraft` đúng, ta giữ mọi bài. Nếu sai, ta chỉ giữ những bài đã đăng. Toán tử `||` có nghĩa là “hoặc”, chỉ cần một trong hai điều kiện đúng.

## Áp dụng vào Article Manager {#application}

Trong `var test = Policy.Visible(false);`, ta đã chọn ẩn bản nháp nhưng chưa kiểm tra bài nào. Hàm trả về ghi nhớ giá trị `false` của `includeDraft` để dùng về sau. Đây là cách một **closure** hoạt động.

Với các bài lần lượt là 3 đã đăng, 2 nháp, 1 đã đăng, `rows.Keep(test)` giữ 3 và 1. Đổi sang `rows.Keep(a => a.Id < 3)` thì phải giữ 2 và 1. Nếu cả hai lượt đều trả 3 và 1, có thể bạn đã viết cố định `article.Published` trong vòng lặp thay vì gọi `test(article)`.

## Viết và kiểm tra trong IDE {#exercises}

Mở `Practice.cs`. Chỉ sửa phần nằm giữa hai dòng chú thích của từng bài. Lưu file rồi chạy lệnh tương ứng. Mỗi lệnh sẽ in `PASS` khi bạn làm đúng. Nếu chạy trước khi sửa, bạn sẽ thấy lỗi vì phần code ban đầu chưa hoàn chỉnh.

1. **20 phút** · Tìm `// policy`, sửa rồi chạy `dotnet run -- policy`.
2. **35 phút** · Tìm `// keep`, sửa rồi chạy `dotnet run -- keep`.

Viết điều kiện article.Published cho đúng một Article trước. Ghép thành article => article.Published rồi mới truyền cho Keep. Trong foreach, test(article) cho một bool, còn ids.Add(article.Id) thay đổi danh sách kết quả.

::exercise{id="ex08-policy"}

::exercise{id="ex08-keep"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz08"}

## Chẩn đoán và sửa lỗi {#debug}

Khi tất cả bài đều hiện, đặt breakpoint trong vòng foreach, quan sát predicate cho riêng ID 2. Nếu compiler yêu cầu bool, kiểm tra bạn đang truyền lambda hay gọi predicate ngay trong danh sách tham số.

## Ghi nhớ và tự kiểm {#summary}

Delegate mang hành vi từ caller đến vòng duyệt. Lambda là một cách tạo delegate. Extension thêm cú pháp gọi tiện dụng trên kiểu nguồn.

[Work with delegates](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/delegates/)
