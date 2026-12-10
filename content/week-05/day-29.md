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
    "Phân loại admin, live site và database.",
    "Ghi đúng runtime, hotfix và quyền có bằng chứng."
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

## Cơ chế cần nắm {#theory}

Admin dùng ASP.NET Web Forms trên .NET Framework. Live site track chính dùng ASP.NET Core MVC. Hai ứng dụng dùng cùng database Xperience nhưng chạy ở hai process và có cấu hình riêng. Editor chỉnh nội dung ở admin, visitor gọi live site. Đọc target framework trong csproj, phiên bản của CMS.Base.dll và package WebApp. Ba dấu vết này cần ghi riêng. Refresh 14 13.0.197 là mốc .NET 10, build của lab dùng WebApp 13.0.219. Kiểm license, quyền editor và domain qua checklist CMS-01.

## Liên hệ với React và TypeScript {#comparison}

Bạn có thể quen một CMS headless nối front end React qua HTTP. Live site Xperience 13 trong track này mang integration package và dùng chung SQL với administration. Cấu hình phiên bản ảnh hưởng cả hai ứng dụng.

## Chạy và lần theo ví dụ {#examples}

Tải ZIP rồi đọc lab-notes/KX13.md. Nhánh sandbox dùng Dancing Goat ASP.NET Core sau khi có quyền. So cấu hình hai project, xem chỗ đăng ký Kentico trong Program.cs và thấy admin có Pages. Nhánh fixture chạy dotnet run --project m05/solution/Trace để liệt kê lệnh mà không mở kết nối CMS.

## Áp dụng vào Corporate Website {#application}

Điểm nối với M04 là interface IArticleRepository. M05 thay nguồn đọc, còn thay đổi Article CMS thực hiện qua administration để đi đúng workflow.

::compatibility{id="kx13-runtime"}

## Thực hành {#exercises}

Ghi bảng kiểm từ máy bạn. Với một mục chưa xác minh, ghi rõ bằng chứng cần có và chọn nhánh fixture trong ZIP cho hôm nay.

Mở lab-notes/KX13.md trong ZIP. Ghi ba cột: file đã đọc, phiên bản nhìn thấy và phần còn cần kiểm trên instance. Dữ liệu trong báo cáo là của môi trường được khảo sát.

::exercise{id="ex29-inventory"}

::exercise{id="ex29-choose"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz29"}

## Debug và lỗi thường gặp {#debug}

Nếu package có nhưng admin không mở, kiểm IID binding, runtime, database dành cho lab và log server được cấp quyền. Nếu chỉ biết số version installer, tiếp tục đọc assembly và project target để xác định đúng mức bằng chứng.

## Tổng kết và nguồn {#summary}

Nộp sơ đồ admin → database ← live site, version của từng phần và bảng điều kiện sandbox. Giữ trạng thái not-run cho thao tác chưa chạy trên CMS.

[Installation Xperience 13](https://docs.kentico.com/13/installation)
