---
{
  "id": "d35",
  "weekId": "w05",
  "day": 35,
  "kind": "review",
  "title": "Ôn mô hình CMS",
  "minutes": 90,
  "level": "intermediate",
  "prereqIds": [
    "d34"
  ],
  "outcomes": [
    "Lần theo một trường từ định nghĩa loại trang tới dữ liệu hiển thị.",
    "Tách kết quả chạy mẫu, biên dịch phần tích hợp và kiểm tra trực tiếp trên CMS."
  ],
  "tags": [
    "Ôn tuần",
    "M05",
    "Xperience 13"
  ],
  "sampleIds": [],
  "exerciseIds": [],
  "quizId": "quiz35",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "ASP.NET Core development",
      "url": "https://docs.kentico.com/13/developing-websites/developing-xperience-applications-using-asp-net-core",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples",
    "files": [
      "m02/solution/Domain/Article.cs",
      "m02/solution/Domain/ArticleStore.cs",
      "m02/solution/Domain/Domain.csproj",
      "m02/solution/Services/ArticleService.cs",
      "m02/solution/Services/IArticleRepository.cs",
      "m02/solution/Services/Services.csproj",
      "m05/solution/Content/Content.csproj",
      "m05/kentico/KenticoBridge.csproj",
      "m05/solution/Content/Models.cs",
      "m05/solution/Content/FixtureSource.cs",
      "m05/solution/Content/FixtureArticleRepository.cs",
      "m05/kentico/KenticoArticleRepository.cs",
      "m05/solution/Trace/Trace.csproj",
      "m05/solution/Trace/Program.cs",
      "m05/solution/Content/PageTypes.cs",
      "m05/starter/README.md",
      "m05/README.md",
      "m05/kentico/KenticoContentExamples.cs",
      "lab-notes/KX13.md"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Khi đổi tiêu đề của bài, tên trên trang và tên trên thẻ trình duyệt có luôn đổi cùng nhau không? Hãy dùng bộ dữ liệu trong `m05` để giải thích và chỉ ra đoạn mã quyết định điều đó. Mở `lab-notes/KX13.md` nếu cần đối chiếu với CMS.

Ôn [ngày 34](#/lesson/d34). Dành 10 phút tái hiện, 40 phút sửa và kiểm, 15 phút ghi bằng chứng, 15 phút quiz và 10 phút đối chiếu bản mẫu.

## Cơ chế cần nắm {#theory}

Một trang có hai nhóm thông tin. `PageNode` cho ta mã, trang cha và URL. `ArticleVersion` cho ta tiêu đề, nội dung và chuyên mục. `ArticleMapper.ToDetail` nhận bản ghi cùng đường dẫn, rồi chọn giá trị cho giao diện. Hãy theo một mã bài qua cả ba bước.

## Chạy và lần theo ví dụ {#examples}

Mở terminal trong `d35`. Với mỗi hàng, thay từ cuối trong `dotnet run --project m05/solution/Trace -- tree` bằng tên lệnh tương ứng.

| Lệnh cuối | Dấu hiệu đọc đúng dữ liệu |
|---|---|
| `tree` | Trang 7 có cha 11 và đường dẫn kết thúc bằng `razor-notes`. |
| `model` | `Title` bắt buộc, `SeoTitle` có thể để trống. |
| `map` | Bài 1 đổi thành Razor mới, tiêu đề SEO cũng đổi theo. |
| `retrieve` | Lấy hai mã 7, 1 theo thứ tự ưu tiên. |
| `media` | Bài 1 có tên công khai khác tên bản nháp. |

Nếu đã khôi phục được gói thư viện, chạy riêng `dotnet build m05/kentico/KenticoBridge.csproj` để kiểm tra phần tích hợp.

## Áp dụng vào Corporate Website {#application}

Ghi kết quả của năm lệnh và website `corporate`, ngôn ngữ `vi-VN`, chế độ `Published` của lần thử đổi tên SEO. Đối chiếu các mục KX-P7-01 đến 05 trong `lab-notes/KX13.md`. Chỉ ghi kết quả CMS khi đã thử trong sandbox. Giữ `not-run` cho các mục còn thiếu.

## Thực hành {#exercises}

Dùng một bản sao của `m05/solution/Trace/Program.cs`. Trong `case "map"`, đổi mã cần tìm từ 1 thành 7, giữ cách tìm `page` theo `row.Id`. Thay `row with { Title = "Razor mới" }` bằng `row with { SeoTitle = "Ghi chú Razor" }`.

Trước khi chạy, ghi dự đoán cho tên hiển thị và tên SEO. Chạy `dotnet run --project m05/solution/Trace -- map`. Cả `Before` và `After` phải là Razor, còn `SEO` là Ghi chú Razor. Nếu cả hai tên cùng đổi, hãy xem bạn vừa gán `Title` hay `SeoTitle`.

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz35"}

## Debug và lỗi thường gặp {#debug}

Nếu output lệch, kiểm scope và version trước khi gỡ mapper. Nếu build không restore, kiểm đúng hotfix và gói ghi trong Bridge csproj.

## Tổng kết và nguồn {#summary}

So solution với bài của bạn và ghi phần thay đổi hôm sau gồm route, paging, navigation và cache.

[ASP.NET Core development](https://docs.kentico.com/13/developing-websites/developing-xperience-applications-using-asp-net-core)
