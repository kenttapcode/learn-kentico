---
{
  "id": "d37",
  "weekId": "w06",
  "day": 37,
  "kind": "lesson",
  "title": "Tối ưu truy xuất và repository",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d36"
  ],
  "outcomes": [
    "Chọn các cột cần đọc và giữ thứ tự ổn định giữa hai trang.",
    "Phân biệt kết quả phân trang trong bộ nhớ với số liệu cần đo trên CMS."
  ],
  "tags": [
    "DocumentQuery",
    "Pagination",
    "Repository"
  ],
  "sampleIds": [
    "demo-d37"
  ],
  "exerciseIds": [
    "ex37-columns",
    "ex37-stable-page"
  ],
  "quizId": "quiz37",
  "compatibilityIds": [
    "page-retrieval"
  ],
  "sources": [
    {
      "title": "Reference DocumentQuery methods",
      "url": "https://docs.kentico.com/13/custom-development/working-with-pages-in-the-api/reference-documentquery-methods",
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
      "lab-notes/KX13.md",
      "m06/solution/Core/ContentFeatures.csproj",
      "m06/solution/Core/PublicationCache.cs",
      "m06/solution/Core/ContentFeatures.cs",
      "m06/solution/Web/CorporateContent.csproj",
      "m06/solution/Web/Program.cs",
      "m06/solution/Web/Models.cs",
      "m06/solution/Web/Controllers/ContentController.cs",
      "m06/solution/Web/Views/_ViewImports.cshtml",
      "m06/solution/Web/Views/_ViewStart.cshtml",
      "m06/solution/Web/Views/Shared/_Layout.cshtml",
      "m06/solution/Web/Views/Content/Home.cshtml",
      "m06/solution/Web/Views/Content/About.cshtml",
      "m06/solution/Web/Views/Content/Index.cshtml",
      "m06/solution/Web/Views/Content/Detail.cshtml",
      "m06/starter/README.md",
      "m06/README.md",
      "m06/solution/Checks/Checks.csproj",
      "m06/solution/Checks/ContentTests.cs",
      "m06/solution/Web/Views/Content/Info.cshtml"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Listing chỉ cần title và URL. Kéo cả body rồi mới cắt trang làm tăng lượng dữ liệu không cần thiết.

Ôn [ngày 36](#/lesson/d36). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Lấy đúng dữ liệu cho trang thứ hai {#theory}

Người đọc chọn trang 2, mỗi trang 2 bài. Ta bỏ qua hai bài đầu và lấy tối đa hai bài tiếp theo. Trong hàm `ListingAsync`, tìm chỗ đổi số trang người đọc nhìn thấy sang chỉ số bắt đầu từ 0 của hàm `Page`. Nếu truyền thẳng 2, bạn sẽ bỏ qua cả trang cần xem.

Hãy hình dung cần in một dòng có liên kết và tiêu đề. Bạn cần mã để nhận biết bài, dữ liệu để tìm đường dẫn, tiêu đề để hiển thị và điểm để sắp xếp. Phần thân bài `Body` không được in ở đây. Việc chỉ chọn những cột cần dùng gọi là **projection**.

Lọc trước, xếp `Rank` giảm dần rồi `NodeID` tăng dần, sau cùng mới lấy một trang. Lúc tối ưu truy vấn thực, còn phải kiểm tra các trường được dùng để tạo URL và làm mới bộ nhớ đệm. Hãy so số liệu trên CMS trước và sau khi thay đổi.

## Liên hệ với React và TypeScript {#comparison}

Trong app React, cắt mảng tại client vẫn phải tải cả mảng. Cắt ở API/provider tránh chuyển mọi hàng. Test Array và test SQL là hai mức riêng.

## Chạy và lần theo ví dụ {#examples}

Để thử các đường dẫn trong ví dụ, chạy `dotnet run --project m06/solution/Web -- --urls http://127.0.0.1:5167` từ `d37`. Mở đường dẫn sau `http://127.0.0.1:5167`. Lệnh build bên dưới chỉ kiểm tra mã tích hợp Kentico. Dùng terminal khác để chạy lệnh đó.

::sample{id="demo-d37"}

Đọc ListingAsync và chọn lại phần title/rank. Ở M06 chạy category=web&page=1 và page=2. Đối chiếu sang seed, rồi lập kế hoạch đo trên sandbox cùng một filter, thứ tự, page size và culture. Chạy một lần cache lạnh và một lần cache ấm đã ghi rõ.

## Áp dụng vào Corporate Website {#application}

Contract của M05 cho phép chuyển source. Giữ projection tại nguồn ở adapter có provider; service fixture vẫn chạy C# trên mảng.

::compatibility{id="page-retrieval"}

## Thực hành {#exercises}

Đọc hai cách phân trang ở hai tệp khác nhau.

1. Trong `m05/kentico/KenticoContentExamples.cs`, tìm `ListingAsync`. Đánh dấu `Columns`, `OrderBy` và `Page`. Với giao diện trang 2, mỗi trang 2 bài, lời gọi là `Page(1, 2)` vì chỉ số ở đây bắt đầu từ 0.
2. Trong `m06/solution/Core/ContentFeatures.cs`, tìm `ListAsync`. Bản mẫu chạy trong bộ nhớ. Mở `/vi-VN/articles?category=web&page=1` rồi trang 2. Dùng **Elements** để đọc `data-id` trên từng thẻ `li` của danh sách. Tên hai bài ở trang đầu giống nhau.
3. Ghi kết quả web mẫu riêng. Muốn kết luận đã giảm số cột hay số hàng thực sự đọc từ SQL, cần có số đo trước và sau trên cùng dữ liệu CMS.

::exercise{id="ex37-columns"}

::exercise{id="ex37-stable-page"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz37"}

## Debug và lỗi thường gặp {#debug}

Nếu mất title, kiểm columns chứa Title và DocumentName. Nếu trang trùng ID, xem rank hòa và chuyển chỉ số trang. Nếu kết quả SQL không giống test, kiểm culture/site và field code.

## Tổng kết và nguồn {#summary}

Filter → sort → page → project. Dùng thứ tự ổn định và ghi địa điểm thực thi trong evidence.

[Reference DocumentQuery methods](https://docs.kentico.com/13/custom-development/working-with-pages-in-the-api/reference-documentquery-methods)
