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
    "Chạy luồng thành công và hủy một request đang chờ mà không chặn thread.",
    "Caller await nhận đúng kết quả và quan sát hủy.",
    "Repository nhận đúng token và caller không chờ đến timeout."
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

Visitor rời listing trong khi repository còn chờ. Caller cần chuyển yêu cầu hủy đến đúng thao tác đang chờ và phân biệt nó với danh sách rỗng.

Ôn lại [bài ngày 10](#/lesson/d10). Dành 10 phút đầu để tải ZIP, giải nén vào thư mục riêng, mở terminal cạnh global.json và chạy `dotnet run`. Các lab dùng SDK 10.0.401, target net10.0.

## Theo một yêu cầu hủy qua await {#theory}

`Task<T>` biểu diễn kết quả tương lai hoặc trạng thái lỗi/hủy. await quan sát task và tiếp tục khi nó hoàn tất. Một async method chạy đồng bộ cho đến khi gặp await trên task chưa hoàn tất. Không cần Task.Run để bọc một API I/O có sẵn bản bất đồng bộ.

CancellationTokenSource thuộc về caller. Cancel báo cho token và các thao tác đã đăng ký. Việc hủy mang tính hợp tác. Task.Delay(delay, token) mô phỏng thời gian đợi và có thể kết thúc sớm khi token báo hủy. await truyền OperationCanceledException cho caller. Kiểm đúng token khi xử lý để lỗi khác vẫn được nhìn thấy.

## Liên hệ với JavaScript và TypeScript {#comparison}

await và Promise quen thuộc từ fetch. Token gần AbortSignal, còn CancellationTokenSource gần AbortController. Một lời gọi không nhận signal/token vẫn có thể tiếp tục sau khi caller đã rời màn hình.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d11"}

Đặt breakpoint ngay sau dòng tạo pending. Task đã tồn tại trong trạng thái chờ khi caller gọi Cancel. Giữ thời gian giả lập một phút để dễ quan sát việc kết thúc sớm.

## Áp dụng vào Article Manager {#application}

ArticleService sẽ chuyển token vào repository M02. Ở môi trường web, token của request đi cùng chuỗi gọi. Không gán status thành “không có bài” khi thao tác bị hủy.

## Viết và kiểm tra trong IDE {#exercises}

Mở Practice.cs. Với mỗi bài, chỉ sửa các dòng bên trong cặp chú thích mang tên bài. Chữ ký hàm, lớp và chương trình kiểm tra đã có sẵn. Dành 20 phút cho `read` rồi 35 phút cho `forward`. Sau mỗi lần sửa, chạy `dotnet run -- read` hoặc `dotnet run -- forward` tương ứng.

Bắt đầu với lần gọi ReadAsync chưa hủy. Đọc lần lượt caller → service → Task.Delay rồi theo chiều ngược khi await kết thúc. Ở lượt thứ hai chỉ thay token. Quan sát kết quả giữa lúc đang chờ.

::exercise{id="ex11-read"}

::exercise{id="ex11-forward"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz11"}

## Chẩn đoán và sửa lỗi {#debug}

Nếu hủy mà vẫn chờ đủ thời gian, kiểm xem token ở Task.Delay có đúng token của caller. Nếu exception bị nuốt, tạm dừng ở catch trong service rồi kiểm tra caller có còn phân biệt cancel và success.

## Ghi nhớ và tự kiểm {#summary}

Caller tạo source, callee nhận token, thao tác chờ phải dùng token. `await` để quan sát kết quả. Ghi transcript riêng cho success và cancel.

[Cancellation in managed threads](https://learn.microsoft.com/en-us/dotnet/standard/threading/cancellation-in-managed-threads)
