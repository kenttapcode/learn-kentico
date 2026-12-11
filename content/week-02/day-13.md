---
{
  "id": "d13",
  "weekId": "w02",
  "day": 13,
  "kind": "lesson",
  "title": "SOLID, attribute, NuGet, solution và debugging",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d12"
  ],
  "outcomes": [
    "Build solution sạch và sửa đúng policy sắp xếp với seed hòa điểm.",
    "Cùng kết quả trên hai thứ tự seed.",
    "Formatter không thay thứ tự, không truy cập repo."
  ],
  "tags": [
    "SOLID",
    "Debugging",
    "NuGet"
  ],
  "sampleIds": [
    "demo-d13"
  ],
  "exerciseIds": [
    "ex13-order",
    "ex13-boundary"
  ],
  "quizId": "quiz13",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Dependencies in .NET libraries",
      "url": "https://learn.microsoft.com/en-us/dotnet/standard/library-guidance/dependencies",
      "checkedOn": "2026-12-04"
    },
    {
      "title": "Microsoft.Extensions.DependencyInjection 10.0.12",
      "url": "https://www.nuget.org/packages/Microsoft.Extensions.DependencyInjection/10.0.12",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m02/day-13",
    "files": [
      "Lab.csproj",
      "Practice.cs",
      "Program.cs",
      "Corporate.slnx",
      "Domain/Domain.csproj",
      "Domain/Article.cs",
      "Services/Services.csproj",
      "Services/LegacyOrder.cs"
    ]
  }
}
---

## Bắt đầu buổi học {#overview}

Ticket từ editor cho biết hai article hòa điểm đổi thứ tự khi refresh. Bạn phải xác định lớp chịu trách nhiệm và bảo vệ quy tắc bằng một input tái hiện được.

Ôn lại [bài ngày 12](#/lesson/d12). Dành 10 phút đầu để tải ZIP, giải nén vào thư mục riêng, mở terminal cạnh global.json và chạy `dotnet run`. Các lab dùng SDK 10.0.401, target net10.0.

## Lần theo lỗi sắp xếp qua solution {#theory}

Tách trách nhiệm theo lý do thay đổi. Domain giữ dữ liệu Article, service định nghĩa thứ tự hiển thị, CLI chọn dependency và in kết quả. Nguyên tắc đảo ngược phụ thuộc giúp service dùng contract nguồn đọc. Để thay quy tắc sort, đưa thay đổi vào service hoặc policy mà service gọi. Tránh sao chép truy vấn vào formatter.

Solution nhóm các project cho build. ProjectReference nối project trong source tree. PackageReference mô tả gói NuGet, restore tải phiên bản yêu cầu và dependency phù hợp. Attribute là metadata gắn vào một khai báo. Obsolete giúp compiler cảnh báo caller về một API cũ trong chính lab này. Nó không tự thay đổi đường chạy của chương trình.

## Liên hệ với JavaScript và TypeScript {#comparison}

Một workspace JS có thể chứa package nội bộ và dependency từ registry. Trong .NET, slnx nhóm project, ProjectReference tạo cạnh dependency cho compiler, còn PackageReference mang tên và version của gói. Một project đứng cùng solution chưa tự có quyền dùng type của project kia.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d13"}

Chạy `dotnet restore Corporate.slnx` rồi `dotnet build Corporate.slnx`. Tìm cảnh báo CS0618 trỏ đến caller trong Program.cs. Khi debug, đặt breakpoint ở RankOnly và ở caller. Do sort deferred, hãy bước tiếp đến string.Join để thấy query được duyệt. Với seed đảo thứ tự, hai article hòa Rank giữ thứ tự nguồn trong bản cũ.

## Áp dụng vào Article Manager {#application}

Giữ LegacyOrder để tái hiện ticket. Viết policy thay thế trong Practice.cs của lab, sau đó đưa policy vào service trong M02. Chạy `dotnet list Lab.csproj package` và `dotnet list Lab.csproj reference` để ghi dependency ngoài và nội bộ.

## Viết và kiểm tra trong IDE {#exercises}

Mở Practice.cs. Với mỗi bài, chỉ sửa các dòng bên trong cặp chú thích mang tên bài. Chữ ký hàm, lớp và chương trình kiểm tra đã có sẵn. Dành 20 phút cho `order` rồi 35 phút cho `boundary`. Sau mỗi lần sửa, chạy `dotnet run -- order` hoặc `dotnet run -- boundary` tương ứng.

Tại lớp domain, ghi các ID sau sort thành một dòng. Đưa nguyên dãy ấy vào ListingText ở lớp trình bày. Nếu ID đã sai trước bước hiển thị, đặt breakpoint ở phép sắp xếp.

::exercise{id="ex13-order"}

::exercise{id="ex13-boundary"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz13"}

## Chẩn đoán và sửa lỗi {#debug}

Nếu compiler không tìm thấy Corporate.Domain, kiểm ProjectReference từ Services. Nếu nuget.org không truy cập được khi restore lần đầu, xem `dotnet nuget list source`. Nếu test chỉ có rank khác nhau, thêm hai hàng cùng rank theo thứ tự ID giảm để nhìn thấy lỗi.

## Ghi nhớ và tự kiểm {#summary}

Ghi lại đường gọi Program → policy → LINQ và seed tái hiện. Build sạch bằng `dotnet clean Corporate.slnx` rồi `dotnet build Corporate.slnx`. Cảnh báo Obsolete ở mẫu LegacyOrder là có chủ đích.

[Dependencies in .NET libraries](https://learn.microsoft.com/en-us/dotnet/standard/library-guidance/dependencies) · [Microsoft.Extensions.DependencyInjection 10.0.12](https://www.nuget.org/packages/Microsoft.Extensions.DependencyInjection/10.0.12)
