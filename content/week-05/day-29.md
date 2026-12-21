---
{
  "id": "d29",
  "weekId": "w05",
  "day": 29,
  "kind": "lesson",
  "title": "Cài đặt Xperience 13 và đọc Dancing Goat",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d28"
  ],
  "outcomes": [
    "Phân biệt trang quản trị, website cho khách và nơi lưu dữ liệu.",
    "Ghi phiên bản quan sát được và xác định phần nào cần quyền truy cập CMS."
  ],
  "tags": [
    "Xperience 13",
    "Dancing Goat",
    "Hotfix"
  ],
  "sampleIds": [],
  "exerciseIds": [
    "ex29-inventory",
    "ex29-choose"
  ],
  "quizId": "quiz29",
  "compatibilityIds": [
    "kx13-runtime"
  ],
  "sources": [
    {
      "title": "Installation Xperience 13",
      "url": "https://docs.kentico.com/13/installation",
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

Bạn tiếp quản một website Xperience 13. Trước khi sửa code, lập sơ đồ hai ứng dụng và kiểm xem có sandbox đủ điều kiện để thử hay chưa.

Ôn [ngày 28](#/lesson/d28). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Phân biệt trang quản trị và website công khai {#theory}

Một người sửa bài trong trang quản trị, người khác đọc ở website công khai. Vẽ hai ô cho hai ứng dụng và một ô cho kho dữ liệu dùng chung. Khi kiểm tra phiên bản, ghi kết quả vào đúng ô. Nếu chưa có môi trường CMS thử nghiệm (sandbox), dùng dữ liệu mẫu sẵn có (fixture) để học phần đọc dữ liệu.

Biên tập viên sửa bài trong ứng dụng quản trị (**administration**). Khách đọc bài ở website công khai (**live site**). Hai ứng dụng dùng chung cơ sở dữ liệu Xperience nhưng chạy riêng. Phần quản trị dùng ASP.NET Web Forms trên .NET Framework. Website của lộ trình này dùng ASP.NET Core MVC.

Khi xem một dự án, đọc đích .NET trong `.csproj`, phiên bản gói WebApp và phiên bản `CMS.Base.dll` ở đúng ứng dụng. Báo cáo `lab-notes/KX13.md` ghi mốc hỗ trợ .NET 10 ở Refresh 14 (13.0.197). Mã tích hợp của khóa dùng WebApp 13.0.219. Khi có máy thử riêng, hãy kiểm tra thêm tên miền, giấy phép và quyền của tài khoản.

## Liên hệ với React và TypeScript {#comparison}

Bạn có thể quen một CMS headless nối front end React qua HTTP. Live site Xperience 13 trong track này mang integration package và dùng chung SQL với administration. Cấu hình phiên bản ảnh hưởng cả hai ứng dụng.

## Chạy và lần theo ví dụ {#examples}

Mở `d29` rồi đọc `lab-notes/KX13.md`. Nhánh sandbox dùng Dancing Goat ASP.NET Core sau khi có quyền. So cấu hình hai project, xem chỗ đăng ký Kentico trong Program.cs và thấy admin có Pages. Nhánh fixture chạy dotnet run --project m05/solution/Trace để liệt kê lệnh mà không mở kết nối CMS.

## Áp dụng vào Corporate Website {#application}

Có ba mức kiểm tra trong các bài tới. **Fixture** là dữ liệu mẫu trong mã C#, chạy được khi chưa có CMS. **Build** kiểm tra mã tích hợp biên dịch được với gói thư viện. **Sandbox** là một bản CMS riêng cho việc thử nghiệm, cần có địa chỉ hoạt động và quyền phù hợp. Ghi riêng kết quả từng mức để biết mình đã thử đến đâu.

::compatibility{id="kx13-runtime"}

## Thực hành {#exercises}

1. Từ `d29`, chạy `dotnet run --project m05/solution/Trace`. Nếu thấy `M05 fixtures: tree, model, map, retrieve, media`, bạn đã sẵn sàng học bằng dữ liệu mẫu. Chọn một lệnh như `dotnet run --project m05/solution/Trace -- tree` để xem dữ liệu.
2. Mở `lab-notes/KX13.md`. Đọc hai dòng “Cài đặt sẵn” và “Live site sẵn”. Các con số trong đó thuộc về **máy đã khảo sát**. Tách chúng khỏi phiên bản trong `m05/kentico/KenticoBridge.csproj` của bài học.
3. Ghi ba cột gồm nguồn thông tin, phiên bản quan sát được và điều chưa xác nhận. Nếu chưa vào được CMS, ghi `not-run` (chưa chạy) cho bước đăng nhập và xuất bản. Bạn vẫn làm tiếp được các bài với `Trace`.

::exercise{id="ex29-inventory"}

::exercise{id="ex29-choose"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz29"}

## Debug và lỗi thường gặp {#debug}

Nếu package có nhưng admin không mở, kiểm tra cấu hình binding trong IIS, runtime, database dành cho lab và log server được cấp quyền. Nếu chỉ biết số version installer, tiếp tục đọc assembly và project target để xác định đúng mức bằng chứng.

## Tổng kết và nguồn {#summary}

Nộp sơ đồ admin → database ← live site, version của từng phần và bảng điều kiện sandbox. Giữ trạng thái not-run cho thao tác chưa chạy trên CMS.

[Installation Xperience 13](https://docs.kentico.com/13/installation)
