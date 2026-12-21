---
{
  "id": "d12",
  "weekId": "w02",
  "day": 12,
  "kind": "lesson",
  "title": "Dependency Injection và vòng đời service",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d11"
  ],
  "outcomes": [
    "Thay kho ba bài bằng kho rỗng mà không sửa cách đếm.",
    "Truyền kho vào hàm tạo của ArticleService.",
    "Kiểm tra khi nào hai lần yêu cầu dịch vụ trả về cùng một đối tượng."
  ],
  "tags": [
    "C#",
    "DI",
    "ArticleService"
  ],
  "sampleIds": [
    "demo-d12"
  ],
  "exerciseIds": [
    "ex12-inject",
    "ex12-scopes"
  ],
  "quizId": "quiz12",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Service lifetimes",
      "url": "https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection/service-lifetimes",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m02/day-12",
    "files": [
      "Lab.csproj",
      "Practice.cs",
      "Program.cs",
      "Repository.cs"
    ]
  }
}
---

## Bắt đầu buổi học {#overview}

Cùng gọi hàm đếm bài, ta muốn nhận 3 khi dùng kho mẫu và 0 khi dùng kho trống. Nếu hàm luôn tự tạo kho mẫu bên trong, bạn sẽ thử được trường hợp thứ hai bằng cách nào?

Ôn lại [bài ngày 11](#/lesson/d11). Dành 10 phút mở thư mục `d12`, chạy `dotnet run` và đối chiếu với [ví dụ](#examples).

## Đưa kho bài vào từ bên ngoài {#theory}

Trong `Practice.cs`, tìm `ArticleService(IRepo repository)`. Hàm tạo nhận một kho bài từ bên ngoài. Cách cấp cho đối tượng thứ nó cần như vậy gọi là **dependency injection** (DI). `IRepo` cho biết kho cần có thao tác nào. Cả `SeedRepo` (ba bài) và `EmptyRepo` (không có bài) đều đáp ứng yêu cầu này.

Ta có thể tự truyền kho lúc gọi `new ArticleService(...)`. Khi số lớp tăng lên, một bộ phận gọi là **DI container** có thể tạo và nối các đối tượng giúp ta. Nơi tập trung khai báo cách lắp các lớp này thường được gọi là **composition root**.

Khi xin một kho từ container (resolve), bạn nhận lại kho cũ hay một kho mới? Điều này tùy cách đăng ký vòng đời.

| Cách đăng ký | Xin hai lần trong nhóm A | Xin tiếp ở nhóm B |
|---|---|---|
| Transient | Hai đối tượng khác nhau | Tạo mới |
| Scoped | Cùng một đối tượng | Tạo mới cho B |
| Singleton | Cùng một đối tượng | Dùng lại đối tượng của A trong cùng container |

Mỗi nhóm ở đây là một phạm vi sử dụng (**scope**). Trong chương trình console ta tự tạo scope, còn ở web thường mỗi yêu cầu có một scope riêng. `using` giúp giải phóng tài nguyên khi dùng xong. Tránh để singleton giữ một đối tượng scoped sau khi scope của nó kết thúc.

## Liên hệ với JavaScript và TypeScript {#comparison}

React Context giúp component đọc dependency từ provider. DI container .NET còn quản lý construction, lifetime và disposal. Re-render của React không tương ứng với việc tạo một scope mới ở server.

## Đọc và chạy ví dụ {#examples}

Hai kho đều chứa ba bài chưa chắc là cùng một kho. Hàm `ReferenceEquals` sẽ cho biết hai biến có trỏ tới đúng một đối tượng hay không.

::sample{id="demo-d12"}

`AddScoped<IRepo, SeedRepo>()` yêu cầu container tạo một `SeedRepo` cho mỗi scope có dùng `IRepo`. Cả hai dòng lấy kho đều dùng chung biến `scope` nên kết quả là `True`. Đổi thử `AddScoped` thành `AddTransient` và chạy lại. Kết quả thành `False` dù số bài trong mỗi kho vẫn là 3.

## Áp dụng vào Article Manager {#application}

Trong `Wiring.Add`, đọc `services.AddScoped<IRepo, SeedRepo>()` là “khi cần IRepo, hãy cấp một SeedRepo cho phạm vi hiện tại”. Đăng ký thêm `ArticleService` để bộ DI có thể tạo nó và đưa kho vào hàm tạo.

Thử xin `ArticleService` hai lần trong cùng một phạm vi (scope), rồi một lần ở phạm vi mới. Dùng `ReferenceEquals` để xem có đúng là **cùng một đối tượng**. Hai kho khác nhau vẫn có thể cùng trả số 3, nên chỉ so số bài sẽ chưa phân biệt được chúng.

## Viết và kiểm tra trong IDE {#exercises}

Mở `Practice.cs`. Chỉ sửa phần nằm giữa hai dòng chú thích của từng bài. Lưu file rồi chạy lệnh tương ứng. Mỗi lệnh sẽ in `PASS` khi bạn làm đúng. Nếu chạy trước khi sửa, bạn sẽ thấy lỗi vì phần code ban đầu chưa hoàn chỉnh.

1. **20 phút** · Tìm `// inject`, sửa rồi chạy `dotnet run -- inject`.
2. **35 phút** · Tìm `// scopes`, sửa rồi chạy `dotnet run -- scopes`.

Ở constructor, this.repository là field trên object, repository bên phải là tham số được truyền vào. Thử Count với hai repository trước khi đăng ký DI. Sang bài scopes, ghi danh tính của lần resolve thứ nhất và thứ hai trong cùng scope.

::exercise{id="ex12-inject"}

::exercise{id="ex12-scopes"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz12"}

## Chẩn đoán và sửa lỗi {#debug}

Khi resolve lỗi, kiểm interface, implementation và đăng ký trước Build. Khi reference trong hai scope giống nhau ngoài dự kiến, kiểm AddSingleton và nơi tạo scope. SDK trên máy cần cài cả Microsoft.AspNetCore.App cho lab host. Kiểm tra bằng `dotnet --list-runtimes`. Nếu fake bị bỏ qua, tìm new SeedRepo trong service.

## Ghi nhớ và tự kiểm {#summary}

Constructor nhận interface. Composition root chọn class. Dùng ReferenceEquals kiểm lifetime và một fake có kết quả riêng để kiểm dependency thực sự được gọi.

[Service lifetimes](https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection/service-lifetimes)
