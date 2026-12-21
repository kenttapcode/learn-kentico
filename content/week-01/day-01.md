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
    "Tự biên dịch và chạy chương trình in tên website.",
    "Đổi tên trong lời chào và so kết quả trước, sau khi biên dịch.",
    "Phân biệt bộ công cụ SDK, phiên bản dự án nhắm tới và phiên bản .NET đang chạy."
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

Hãy tưởng tượng bạn vừa đổi tên website từ Corporate sang News trong `Program.cs`. Bạn lưu xong mà chạy ứng dụng vẫn thấy tên cũ. Có phải bạn sửa nhầm file? Hôm nay ta sẽ tự tạo tình huống này để biết lúc nào cần biên dịch lại.

Nếu mới chuyển từ JS/TS sang C#, hãy học [bốn buổi nhập môn, bắt đầu từ cách chạy chương trình](#/lesson/cs01). Bạn cũng có thể làm trực tiếp bài hôm nay bằng chuỗi có sẵn. Dành 10 phút mở thư mục `d01`, chạy `dotnet run` và đối chiếu với [ví dụ](#examples). Bài này dùng .NET SDK 10.0.401 và nhắm đến `net10.0`.

## Từ một dòng chữ đến chương trình chạy được {#theory}

Mở thư mục `d01`. Bạn sẽ dùng ba file sau.

| File | Mở để xem gì? |
|---|---|
| `Program.cs` | Các câu lệnh C# bạn viết. Tìm dòng in tên website. |
| `Lab.csproj` | Cấu hình của dự án. `Exe` cho biết đây là ứng dụng có thể chạy. `net10.0` cho biết dự án dùng các API của .NET 10. |
| `global.json` | Phiên bản bộ công cụ phát triển (SDK) mà dự án yêu cầu. |

Hãy thử từng lệnh ở cùng một cửa sổ terminal.

1. `dotnet --version` cho biết máy đang chọn SDK nào. SDK chứa trình biên dịch để chuyển mã C# thành chương trình.
2. `dotnet build` biên dịch dự án. Tìm đường dẫn kết thúc bằng `Lab.dll` trong kết quả. File chứa mã đã biên dịch này còn gọi là **assembly**.
3. `dotnet bin/Debug/net10.0/Lab.dll` chạy đúng bản vừa tạo. Môi trường thực thi (**runtime**) nạp và chạy mã trong file đó.

Nếu sửa `Program.cs` rồi chạy lại lệnh số 3, bạn vẫn chạy bản đã biên dịch trước khi sửa. Lệnh `dotnet run` tiện hơn khi đang viết code vì nó sẽ biên dịch lại nếu cần rồi chạy. Dùng `dotnet --list-runtimes` để xem các runtime đã cài và `dotnet --info` để xem thêm vị trí cài đặt.

## Liên hệ với JavaScript và TypeScript {#comparison}

Bạn từng chạy npm build rồi dùng Node để chạy JavaScript. Ở đây csproj khai báo target và dotnet build sinh assembly. global.json tham gia chọn SDK khi đứng ở thư mục dự án. Nó không mô tả toàn bộ dependency như package-lock.json.

## Đọc và chạy ví dụ {#examples}

::sample{id="demo-d01"}

Dấu ngoặc kép bao quanh phần chữ cần in. Trong `Program.cs`, thử đổi `Corporate` thành tên của bạn, lưu rồi chạy `dotnet run`. Chữ trong ngoặc thay đổi thế nào thì kết quả trên màn hình thay đổi như thế đó. Đặt lại `Corporate` trước bài tập.

Bạn có thể bỏ qua phần kiểm tra `runtime` ở đầu file cho đến bài tập 2. Nó chỉ chạy khi bạn gõ `dotnet run -- runtime`. [Ôn cách chạy dòng C# đầu tiên](#/lesson/cs01).

## Áp dụng vào Article Manager {#application}

Bạn vừa chạy một chương trình nhận lệnh trong terminal (CLI). Khi mở dự án khác, hãy tìm tệp `.csproj` và đọc dòng `TargetFramework` trước. Ví dụ, `net10.0` cho biết ứng dụng hướng tới .NET 10. Trong khóa này, phần website phục vụ khách dùng ASP.NET Core. Phần quản trị của Xperience 13 dùng ASP.NET Web Forms trên .NET Framework và có cách chạy riêng.

## Viết và kiểm tra trong IDE {#exercises}

Đặt lại dòng in trong `Program.cs` thành `Console.WriteLine("Corporate CMS");` trước khi bắt đầu. Dành 20 phút so bản build và 35 phút xác định ba thông tin phiên bản, lặp lại từ một terminal mới. Chỉ bài đầu cần sửa một chuỗi trong Program.cs.

::exercise{id="ex01-banner"}

::exercise{id="ex01-runtime"}

## Kiểm tra sau thực hành {#quiz}

Dành 15 phút trả lời, sau đó mở lịch sử để đối chiếu câu sai với code vừa chạy.

::quiz{id="quiz01"}

## Chẩn đoán và sửa lỗi {#debug}

Nếu báo thiếu SDK, so kết quả `dotnet --list-sdks` với global.json. Nếu báo không tìm thấy project, kiểm tra thư mục hiện tại có Lab.csproj. Nếu DLL vẫn in tên cũ, so thời điểm sửa Program.cs với lần build thành công gần nhất.

## Ghi nhớ và tự kiểm {#summary}

Nếu bạn đã lưu “News CMS” mà vẫn thấy “Corporate CMS”, hãy kiểm tra mình đang chạy tệp nào. Sửa `Program.cs` chỉ thay mã nguồn. `dotnet build` tạo lại tệp DLL. Chạy lại chính DLL đó để thấy tên mới. Ghi kèm phiên bản SDK dùng để biên dịch và phiên bản .NET thật sự chạy chương trình.

[Lệnh dotnet](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet) · [Kentico Xperience 13 system requirements](https://docs.kentico.com/13/installation/system-requirements)
