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
    "Gọi cùng bộ lọc với hai predicate khác nhau và dự đoán hai dãy ID.",
    "Một policy kiểm đúng cả public lẫn draft.",
    "Hai điều kiện dùng cùng vòng duyệt và nguồn rỗng cho danh sách rỗng."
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

Cùng danh sách Article, editor muốn xem tất cả còn visitor chỉ xem bài đã đăng. Bạn giữ một vòng duyệt và truyền điều kiện vào từ caller.

Ôn lại [bài ngày 7](#/lesson/d07). Dành 10 phút đầu để tải ZIP, giải nén vào thư mục riêng, mở terminal cạnh global.json và chạy `dotnet run`. Các lab dùng SDK 10.0.401, target net10.0.

## Truyền điều kiện lọc qua delegate {#theory}

Delegate mô tả một chữ ký có thể gọi. `Func<Article,bool>` nhận một Article và trả bool. Biểu thức a => a.Published tạo một hàm phù hợp chữ ký khi compiler biết kiểu mong đợi. Truyền predicate khác với thực thi nó. Chỉ tại predicate(article) thì kết quả của phần tử hiện tại mới được tính.

Extension method có thể khai báo trong static class với tham số đầu tiên mang từ khóa this. Cú pháp rows.Keep(test) tương ứng với Filters.Keep(rows,test). Method của lab tạo List mới ngay khi được gọi. Thời điểm thực thi do code của method quyết định.

## Liên hệ với JavaScript và TypeScript {#comparison}

Callback của Array.filter nhận một phần tử và trả giá trị dùng để xét giữ lại. Với `Func<Article,bool>`, compiler yêu cầu đúng bool. Viết a => a.Title sẽ bị lỗi kiểu thay vì tự chuyển chuỗi thành truthy.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d08"}

Đọc kiểu từ trái sang phải, đầu vào Article, đầu ra bool. Thử đổi thân lambda thành article.Id == 2 và so hai dòng trước và sau.

## Áp dụng vào Article Manager {#application}

Chuyển ArticleStore.All của M01 sang hàm lọc. Tham số predicate cho phép test với draft, nguồn rỗng và một điều kiện tùy ý. D09 sẽ thay vòng lặp này bằng Where và thêm phép chiếu.

## Viết và kiểm tra trong IDE {#exercises}

Mở Practice.cs. Với mỗi bài, chỉ sửa các dòng bên trong cặp chú thích mang tên bài. Chữ ký hàm, lớp và chương trình kiểm tra đã có sẵn. Dành 20 phút cho `policy` rồi 35 phút cho `keep`. Sau mỗi lần sửa, chạy `dotnet run -- policy` hoặc `dotnet run -- keep` tương ứng.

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
