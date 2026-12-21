---
{
  "id": "d11",
  "weekId": "w02",
  "day": 11,
  "kind": "lesson",
  "title": "Task, async/await và CancellationToken",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d10"
  ],
  "outcomes": [
    "Thử đọc thành công rồi yêu cầu hủy khi đang chờ.",
    "Phân biệt nhận được kết quả và nhận được thông báo hủy.",
    "Chuyển tín hiệu hủy đến thao tác đọc để có thể dừng sớm."
  ],
  "tags": [
    "C#",
    "Async",
    "CancellationToken"
  ],
  "sampleIds": [
    "demo-d11"
  ],
  "exerciseIds": [
    "ex11-read",
    "ex11-forward"
  ],
  "quizId": "quiz11",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Cancellation in managed threads",
      "url": "https://learn.microsoft.com/en-us/dotnet/standard/threading/cancellation-in-managed-threads",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m02/day-11",
    "files": [
      "Lab.csproj",
      "Practice.cs",
      "Program.cs"
    ]
  }
}
---

## Bắt đầu buổi học {#overview}

Bạn mở danh sách bài viết rồi đóng trang trước khi dữ liệu về. Chương trình có cần đợi đủ một phút nữa không? Ta sẽ mô phỏng một lần chờ rồi gửi tín hiệu dừng ngay.

Ôn lại [bài ngày 10](#/lesson/d10). Dành 10 phút mở thư mục `d11`, chạy `dotnet run` và đối chiếu với [ví dụ](#examples).

## Theo một yêu cầu hủy qua await {#theory}

Hãy hình dung bạn bấm tìm bài rồi đổi ý trong lúc chờ. Có hai việc cần theo dõi riêng.

- `Task<int>` là một công việc sẽ trả về số nguyên nếu thành công. `await` cho phép hàm chờ kết quả. Nếu công việc chưa xong, đoạn gọi hàm có thể làm tiếp việc khác. Khi thành công, ví dụ `ReadAsync` trả số `3`.
- `CancellationTokenSource` là nơi phát yêu cầu hủy bằng `Cancel()`. `source.Token` là tín hiệu bạn đưa cho từng hàm. `Task.Delay(delay, token)` giả lập thời gian chờ và lắng nghe tín hiệu đó. Khi bị hủy trong lúc chờ, `await` báo `OperationCanceledException` và không chạy tới `return 3`.

Trong `Practice.cs`, đọc `Func<CancellationToken, Task<int>> read` từ trái qua phải. `read` là hàm nhận một tín hiệu hủy và trả một công việc. `RunAsync` chỉ cần gọi `read` với đúng `token` nhận được rồi trả công việc ấy cho nơi gọi. Nếu truyền `CancellationToken.None`, bên đang chờ sẽ không nhận được yêu cầu hủy.

## Liên hệ với JavaScript và TypeScript {#comparison}

await và Promise quen thuộc từ fetch. Token gần AbortSignal, còn CancellationTokenSource gần AbortController. Một lời gọi không nhận signal/token vẫn có thể tiếp tục sau khi caller đã rời màn hình.

## Đọc và chạy ví dụ {#examples}

Chú ý thứ tự của ba việc. Bắt đầu chờ, yêu cầu hủy, rồi mới đọc kết quả. Hãy đoán chương trình sẽ in gì và liệu bạn có phải chờ đủ một phút.

::sample{id="demo-d11"}

1. `source` có quyền gửi yêu cầu hủy. `source.Token` là phần truyền cho công việc để nó nhận được tín hiệu.
2. `Task.Delay` bắt đầu đợi. Biến `pending` đại diện cho việc chờ còn dang dở. Khi chạy tới `source.Cancel()`, việc chờ nhận được tín hiệu và kết thúc sớm.
3. `await pending` phát sinh `OperationCanceledException`. Nhánh `catch` xử lý tình huống đó và in `CANCELED`.

Thử rút thời gian xuống `TimeSpan.FromSeconds(2)`, rồi bỏ tham số `source.Token` ở dòng tạo `pending`. Chương trình sẽ đợi đủ hai giây và không in `CANCELED`. Đó là lý do ở bài tập 2 bạn phải chuyển tiếp chính token đã nhận.

## Áp dụng vào Article Manager {#application}

ArticleService sẽ chuyển token vào repository M02. Ở môi trường web, token của request đi cùng chuỗi gọi. Không gán status thành “không có bài” khi thao tác bị hủy.

## Viết và kiểm tra trong IDE {#exercises}

Mở `Practice.cs`. Chỉ sửa phần nằm giữa hai dòng chú thích của từng bài. Lưu file rồi chạy lệnh tương ứng. Mỗi lệnh sẽ in `PASS` khi bạn làm đúng. Nếu chạy trước khi sửa, bạn sẽ thấy lỗi vì phần code ban đầu chưa hoàn chỉnh.

1. **20 phút** · Tìm `// read`, sửa rồi chạy `dotnet run -- read`.
2. **35 phút** · Tìm `// forward`, sửa rồi chạy `dotnet run -- forward`.

Bắt đầu với lần gọi ReadAsync chưa hủy. Đọc lần lượt caller → service → Task.Delay rồi theo chiều ngược khi await kết thúc. Ở lượt thứ hai chỉ thay token. Quan sát kết quả giữa lúc đang chờ.

::exercise{id="ex11-read"}

::exercise{id="ex11-forward"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz11"}

## Chẩn đoán và sửa lỗi {#debug}

Nếu hủy mà vẫn chờ đủ thời gian, kiểm xem token ở Task.Delay có đúng token của caller. Nếu exception bị nuốt, tạm dừng ở catch trong service rồi kiểm tra caller có còn phân biệt cancel và success.

## Ghi nhớ và tự kiểm {#summary}

Lần theo đường đi của tín hiệu từ `Cancel()` qua `RunAsync` đến `Task.Delay`. Nếu chỉ kiểm tra tín hiệu sau khi đã chờ xong, người dùng vẫn phải đợi hết thời gian dù cuối cùng màn hình báo hủy.

[Cancellation in managed threads](https://learn.microsoft.com/en-us/dotnet/standard/threading/cancellation-in-managed-threads)
