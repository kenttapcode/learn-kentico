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
    "Chứng minh hai lần resolve trong cùng scope dùng một instance và thay repository qua constructor.",
    "Cùng service type hoạt động với hai nguồn.",
    "Hai scope chứa repository khác nhau và service resolve thành công."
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

Muốn kiểm ArticleService khi chưa có CMS, bạn cần đưa một nguồn bài giả vào cùng service mà CLI đang dùng.

Ôn lại [bài ngày 11](#/lesson/d11). Dành 10 phút đầu để tải ZIP, giải nén vào thư mục riêng, mở terminal cạnh global.json và chạy `dotnet run`. Các lab dùng SDK 10.0.401, target net10.0.

## Lắp ArticleService từ dependency {#theory}

Dependency injection đưa cộng tác viên vào object từ bên ngoài. Service chỉ gọi contract IRepo. Composition root là nơi chọn implementation, đăng ký lifetime và tạo scope cho một đơn vị công việc. Với console host, ta tự tạo scope; trong ứng dụng web, framework thường tạo scope cho request.

Transient tạo instance ở mỗi lần resolve. Scoped dùng một instance trong một scope. Singleton dùng cùng instance trong vòng đời container. Singleton giữ một dependency scoped dài hơn scope sẽ làm sai ranh giới tài nguyên. Dùng using để container giải phóng dependency mà nó sở hữu khi scope đóng.

## Liên hệ với JavaScript và TypeScript {#comparison}

React Context giúp component đọc dependency từ provider. DI container .NET còn quản lý construction, lifetime và disposal. Re-render của React không tương ứng với việc tạo một scope mới ở server.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d12"}

Đặt hai breakpoint tại GetRequiredService. Mở thêm một scope trên host.Services và thử lại phép so sánh qua hai scope. Instance của SeedRepo là điểm cần quan sát, cùng số lượng bản ghi chưa chứng minh cùng instance.

## Áp dụng vào Article Manager {#application}

M02 dùng repository trong bộ nhớ với fixture nhỏ. Test tạo ArticleService bằng fake trực tiếp giúp tái hiện nguồn rỗng. Ở P6 vẫn có thể dùng contract này từ controller.

## Viết và kiểm tra trong IDE {#exercises}

Mở Practice.cs. Với mỗi bài, chỉ sửa các dòng bên trong cặp chú thích mang tên bài. Chữ ký hàm, lớp và chương trình kiểm tra đã có sẵn. Dành 20 phút cho `inject` rồi 35 phút cho `scopes`. Sau mỗi lần sửa, chạy `dotnet run -- inject` hoặc `dotnet run -- scopes` tương ứng.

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
