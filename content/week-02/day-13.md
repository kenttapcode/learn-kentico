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
    "Sửa cách xếp bài cùng điểm rồi biên dịch lại cả nhóm dự án.",
    "Xếp ra cùng kết quả dù đảo thứ tự dữ liệu đầu vào.",
    "Định dạng mỗi mã trên một dòng và giữ nguyên thứ tự."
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

Hai bài 3 và 1 có cùng 10 điểm. Hôm nay danh sách hiển thị 3 trước, hôm sau lại hiển thị 1 trước. Ta cần tìm chỗ quyết định thứ tự, rồi kiểm tra rằng đổi thứ tự đầu vào vẫn cho cùng một kết quả.

Ôn lại [bài ngày 12](#/lesson/d12). Dành 10 phút mở thư mục `d13`, chạy `dotnet run` và đối chiếu với [ví dụ](#examples).

## Lần theo lỗi sắp xếp qua solution {#theory}

Nếu danh sách hiện `#3` trước `#1` khi hai bài cùng điểm, lỗi nằm ở bước xếp thứ tự. Nếu đúng thứ tự nhưng thiếu dấu `#`, lỗi nằm ở bước tạo chữ. Hai yêu cầu có thể thay đổi riêng. Đây là ví dụ về nguyên tắc một trách nhiệm trong SOLID.

| Tệp hoặc lớp | Vai trò trong bài này |
|---|---|
| `Corporate.slnx` | Gom các dự án để mở và biên dịch cùng nhau (solution). |
| `Lab.csproj` | Mô tả dự án chạy lệnh. `ProjectReference` trỏ tới dự án khác trong mã nguồn. `PackageReference` khai báo thư viện lấy qua NuGet. |
| `StableOrder.SortIds` | Tính thứ tự và trả mảng mã, chưa thêm ký tự trang trí. |
| `ListingText.Format` | Biến từng mã thành chữ rồi ghép các dòng. |

Khi trình biên dịch cảnh báo `Obsolete`, hãy tìm dấu `[Obsolete(...)]` trên mã cũ. Đây là thông tin gắn vào khai báo (attribute) để báo cho người dùng hàm biết nó đã cũ. Hàm vẫn chạy nên ta còn tái hiện được lỗi.

## Liên hệ với JavaScript và TypeScript {#comparison}

Một workspace JS có thể chứa package nội bộ và dependency từ registry. Trong .NET, slnx nhóm project, ProjectReference tạo cạnh dependency cho compiler, còn PackageReference mang tên và version của gói. Một project đứng cùng solution chưa tự có quyền dùng type của project kia.

## Đọc và chạy ví dụ {#examples}

Chạy `dotnet restore Corporate.slnx` rồi `dotnet build Corporate.slnx`. Nếu thấy cảnh báo `CS0618`, tìm hàm `RankOnly` được đánh dấu `Obsolete` trong thư mục `Services`. Cảnh báo ở đây là một phần của bài. Đọc hai cặp số trong `rows` theo thứ tự mã bài, điểm.

::sample{id="demo-d13"}

Hàm cũ `RankOnly` chỉ xét điểm. Cả hai bài đều được 10 điểm nên chúng giữ nguyên thứ tự đầu vào, tức `3,1`. Đổi chỗ hai phần tử rồi chạy lại. Nếu kết quả chuyển thành `1,3`, bạn đã tái hiện được lỗi.

Trong bài tập 1, hãy thêm tiêu chí mã tăng dần khi bằng điểm. Với cả hai cách sắp đầu vào trên, kết quả cần là `1,3`. Sau đó mới chuyển dãy số cho phần hiển thị. Lúc gỡ lỗi, dừng ở `RankOnly` rồi đi tiếp đến `string.Join` để thấy thời điểm truy vấn được duyệt.

## Áp dụng vào Article Manager {#application}

Mở `Practice.cs` và giữ nguyên `LegacyOrder` trong mã mẫu. Ví dụ, khi `SortIds` đã trả `1, 3`, `ids.Select(id => $"#{id}")` tạo hai chuỗi `#1` và `#3`. Dùng `string.Join` với `Environment.NewLine` để đưa mỗi chuỗi lên một dòng. Sau đó chạy `dotnet list Lab.csproj reference` và `dotnet list Lab.csproj package`. Đối chiếu tên dự án và tên thư viện với hai loại khai báo trong tệp `.csproj`.

## Viết và kiểm tra trong IDE {#exercises}

Mở `Practice.cs`. Chỉ sửa phần nằm giữa hai dòng chú thích của từng bài. Lưu file rồi chạy lệnh tương ứng. Mỗi lệnh sẽ in `PASS` khi bạn làm đúng. Nếu chạy trước khi sửa, bạn sẽ thấy lỗi vì phần code ban đầu chưa hoàn chỉnh.

1. **20 phút** · Tìm `// order`, sửa rồi chạy `dotnet run -- order`.
2. **35 phút** · Tìm `// boundary`, sửa rồi chạy `dotnet run -- boundary`.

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
