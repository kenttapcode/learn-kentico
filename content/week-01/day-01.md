---
{
  "id": "d01",
  "weekId": "w01",
  "day": 1,
  "kind": "lesson",
  "title": "SDK, runtime, .NET và .NET Framework",
  "minutes": 120,
  "level": "basic",
  "prereqIds": [],
  "outcomes": [
    "Từ terminal mới, build và chạy tên website, xác định SDK và runtime đang dùng.",
    "Hai tên đầu vào tạo hai banner tương ứng.",
    "Nhãn lấy major version từ tiến trình và transcript ghi riêng SDK."
  ],
  "tags": [
    ".NET CLI",
    "SDK",
    "Runtime"
  ],
  "sampleIds": [
    "demo-d01"
  ],
  "exerciseIds": [
    "ex01-banner",
    "ex01-runtime"
  ],
  "quizId": "quiz01",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Lệnh dotnet",
      "url": "https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet",
      "checkedOn": "2026-12-04"
    },
    {
      "title": "Kentico Xperience 13 system requirements",
      "url": "https://docs.kentico.com/13/installation/system-requirements",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m01/day-01",
    "files": [
      "Lab.csproj",
      "Practice.cs",
      "Program.cs"
    ]
  }
}
---

## Bắt đầu buổi học {#overview}

Editor muốn mở công cụ quản lý và nhìn thấy tên website trước khi nhập lệnh. Hôm nay bạn chạy ứng dụng console đầu tiên và xác định phần nào của máy chịu trách nhiệm build, phần nào thực thi nó.

Bạn đã biết đọc một hàm JavaScript và chạy lệnh trong terminal. Dành 10 phút đầu để tải ZIP, giải nén vào thư mục riêng, mở terminal cạnh global.json và chạy `dotnet run`. Các lab dùng SDK 10.0.401, target net10.0.

## Từ project đến ứng dụng chạy được {#theory}

Tệp Lab.csproj mô tả sản phẩm. OutputType bằng Exe chọn điểm vào thực thi. TargetFramework bằng net10.0 xác định tập API có thể gọi khi biên dịch. SDK chứa compiler và các công cụ restore/build. Khi chạy, host dotnet chọn runtime tương thích để nạp assembly đã build. Bản vá SDK và bản vá runtime có thể mang số khác nhau.

Chạy `dotnet --version` bên cạnh global.json để thấy SDK được chọn. Chạy `dotnet --list-runtimes` để xem các runtime đã cài. Sau `dotnet build`, chạy `dotnet bin/Debug/net10.0/Lab.dll` để thử trực tiếp đầu ra. Dùng `dotnet --info` khi cần xác định kiến trúc và vị trí cài. Với lab .NET 10 trên máy mới, hãy cài SDK đúng feature band ghi trong global.json trước buổi học.

## Liên hệ với JavaScript và TypeScript {#comparison}

Bạn từng chạy npm build rồi dùng Node để chạy JavaScript. Ở đây csproj khai báo target và dotnet build sinh assembly. global.json tham gia chọn SDK khi đứng ở thư mục dự án. Nó không mô tả toàn bộ dependency như package-lock.json.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d01"}

Đổi Corporate thành tên khác, lưu Program.cs rồi chạy lại. Để tự tạo một CLI, mở một thư mục trống bên cạnh thư mục lab, chạy `dotnet new console -f net10.0` rồi `dotnet run`. Xem csproj và Program.cs được sinh, rồi thử đổi lời chào. Trong Practice.cs, Banner là method nhận một chuỗi tên site và trả về một chuỗi. Dấu `=>` bắt đầu biểu thức trả về. `$"..."` cho phép chèn giá trị của biến giữa dấu ngoặc nhọn. Thử đổi text sau khi build và gọi thẳng DLL cũ. Lệnh gọi DLL tiếp tục in tên cũ cho tới lần build tiếp theo.

## Áp dụng vào Article Manager {#application}

CLI và live site ASP.NET Core của track chính chạy trên .NET hiện đại. Ứng dụng administration của Xperience 13 dùng ASP.NET Web Forms trên .NET Framework. Khi nhận một project, tìm target trong project file trước khi chọn SDK hoặc cách chạy.

## Viết và kiểm tra trong IDE {#exercises}

Mở Practice.cs. Giữ Program.cs để đối chiếu đầu vào và kết quả. Với mỗi bài, thay toàn bộ phần giữa hai dòng chú thích mang tên bài. Chạy lệnh kiểm trong tiêu chí sau mỗi lần sửa. Phân bổ 20 phút cho bài đầu và 35 phút cho bài sau.

::exercise{id="ex01-banner"}

::exercise{id="ex01-runtime"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz01"}

## Chẩn đoán và sửa lỗi {#debug}

Nếu báo thiếu SDK, so kết quả `dotnet --list-sdks` với global.json. Nếu báo không tìm thấy project, kiểm tra thư mục hiện tại có Lab.csproj. Nếu DLL vẫn in tên cũ, so thời điểm sửa Program.cs với lần build thành công gần nhất.

## Ghi nhớ và tự kiểm {#summary}

SDK để build, TargetFramework mô tả API đích, runtime nạp assembly. Lưu transcript gồm lệnh kiểm SDK, build, chạy DLL và tên website. Mở terminal thứ hai và lặp lại từ thư mục vừa giải nén.

[Lệnh dotnet](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet) · [Kentico Xperience 13 system requirements](https://docs.kentico.com/13/installation/system-requirements)
