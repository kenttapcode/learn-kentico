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
    "Đổi tên trong lời chào và quan sát kết quả trước và sau khi build.",
    "Ghi riêng phiên bản SDK, target framework và runtime của tiến trình."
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
      "Program.cs"
    ]
  }
}
---

## Bắt đầu buổi học {#overview}

Editor muốn mở công cụ quản lý và nhìn thấy tên website trước khi nhập lệnh. Hôm nay bạn chạy ứng dụng console đầu tiên và xác định phần nào của máy chịu trách nhiệm build, phần nào thực thi nó.

Nếu mới chuyển từ JS/TS sang C#, hãy học [bốn buổi nhập môn, bắt đầu từ cách chạy chương trình](#/lesson/cs01). Bạn cũng có thể làm trực tiếp bài hôm nay bằng chuỗi có sẵn. Dành 10 phút đầu để tải ZIP, giải nén vào thư mục riêng, mở terminal cạnh global.json và chạy `dotnet run`. Các lab dùng SDK 10.0.401, target net10.0.

## Từ project đến ứng dụng chạy được {#theory}

Tệp Lab.csproj mô tả sản phẩm. OutputType bằng Exe chọn điểm vào thực thi. TargetFramework bằng net10.0 xác định tập API có thể gọi khi biên dịch. SDK chứa compiler và các công cụ restore/build. Khi chạy, host dotnet chọn runtime tương thích để nạp assembly đã build. Bản vá SDK và bản vá runtime có thể mang số khác nhau.

Chạy `dotnet --version` bên cạnh global.json để thấy SDK được chọn. Chạy `dotnet --list-runtimes` để xem các runtime đã cài. Sau `dotnet build`, chạy `dotnet bin/Debug/net10.0/Lab.dll` để thử trực tiếp đầu ra. Dùng `dotnet --info` khi cần xác định kiến trúc và vị trí cài. Với lab .NET 10 trên máy mới, hãy cài SDK đúng feature band ghi trong global.json trước buổi học.

## Liên hệ với JavaScript và TypeScript {#comparison}

Bạn từng chạy npm build rồi dùng Node để chạy JavaScript. Ở đây csproj khai báo target và dotnet build sinh assembly. global.json tham gia chọn SDK khi đứng ở thư mục dự án. Nó không mô tả toàn bộ dependency như package-lock.json.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d01"}

Chạy ví dụ rồi chỉ vào phần chữ nằm trong ngoặc kép. Đổi Corporate thành tên khác ở bản thử và chạy lại. Muốn tạo project tương tự, mở một thư mục trống, chạy `dotnet new console -f net10.0` rồi `dotnet run`. Nhánh in phiên bản trong ZIP đã được viết sẵn. [Ôn cách chạy dòng C# đầu tiên](#/lesson/cs01).

## Áp dụng vào Article Manager {#application}

CLI và live site ASP.NET Core của track chính chạy trên .NET hiện đại. Ứng dụng administration của Xperience 13 dùng ASP.NET Web Forms trên .NET Framework. Khi nhận một project, tìm target trong project file trước khi chọn SDK hoặc cách chạy.

## Viết và kiểm tra trong IDE {#exercises}

Bắt đầu với ZIP mới. Dành 20 phút so bản build và 35 phút xác định ba thông tin phiên bản, lặp lại từ một terminal mới. Chỉ bài đầu cần sửa một chuỗi trong Program.cs.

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
