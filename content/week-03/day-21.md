---
{
  "id": "d21",
  "weekId": "w03",
  "day": 21,
  "kind": "review",
  "title": "Ôn luồng MVC",
  "minutes": 90,
  "level": "intermediate",
  "prereqIds": [
    "d20"
  ],
  "outcomes": [
    "Lần theo một lượt mở trang từ URL đến nội dung hiển thị.",
    "Phân biệt hai nguyên nhân trả 404 và kiểm tra biểu mẫu trước, sau khi lưu."
  ],
  "tags": [
    "Ôn tuần",
    "MVC",
    "M03"
  ],
  "sampleIds": [],
  "exerciseIds": [],
  "quizId": "quiz21",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Integration tests",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples",
    "files": [
      "m03/README.md",
      "m02/solution/Domain/Article.cs",
      "m02/solution/Domain/ArticleStore.cs",
      "m02/solution/Domain/Domain.csproj",
      "m02/solution/Services/ArticleService.cs",
      "m02/solution/Services/IArticleRepository.cs",
      "m02/solution/Services/Services.csproj",
      "m03/starter/Web/CorporateMvc.csproj",
      "m03/starter/Web/Program.cs",
      "m03/starter/Web/Controllers/HomeController.cs",
      "m03/starter/Web/Views/_ViewImports.cshtml",
      "m03/starter/Web/Views/Home/Index.cshtml",
      "m03/solution/Web/CorporateMvc.csproj",
      "m03/solution/Web/Program.cs",
      "m03/solution/Web/Controllers/HomeController.cs",
      "m03/solution/Web/Views/_ViewImports.cshtml",
      "m03/solution/Web/Views/Home/Index.cshtml",
      "m03/solution/Web/WebArticleStore.cs",
      "m03/solution/Web/Models.cs",
      "m03/solution/Web/Controllers/ArticlesController.cs",
      "m03/solution/Web/Views/_ViewStart.cshtml",
      "m03/solution/Web/Views/Shared/_Layout.cshtml",
      "m03/solution/Web/Views/Shared/_ArticleCard.cshtml",
      "m03/solution/Web/Views/Home/About.cshtml",
      "m03/solution/Web/Views/Articles/Index.cshtml",
      "m03/solution/Web/Views/Articles/Detail.cshtml",
      "m03/solution/Web/Views/Articles/Edit.cshtml"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Hôm nay bạn kiểm tra đường đi từ danh sách đến chi tiết và sửa tên. Nếu trang báo 404, hãy phân biệt URL sai với mã bài chưa có. Nếu tên nhập sai, kiểm tra người dùng có thể sửa lại ngay trên biểu mẫu hay không.

Ôn [ngày 20](#/lesson/d20). Dành 10 phút mở dự án, 40 phút thử và sửa, 15 phút ghi kết quả, 15 phút làm quiz và 10 phút đối chiếu.

## Chạy và lần theo ví dụ {#examples}

Nếu đã hoàn thành ngày 20, hãy mở terminal **ở `d20`** và chạy lại bản bạn đã sửa. Thư mục này có sẵn các chức năng từ các ngày trước.

```powershell
dotnet run --project m03/practice/Web -- --environment Development --urls http://localhost:5165
```

Nếu vào thẳng buổi ôn, mở terminal **ở `d21`** và dùng bản hoàn chỉnh bên dưới để quan sát. `m03/starter/Web` chỉ có trang chủ. Mỗi lần chỉ chạy một web trên cổng 5165. Dùng `Ctrl+C` để dừng bản đang chạy trước khi đổi.

```powershell
dotnet run --project m03/solution/Web -- --environment Development --urls http://localhost:5165
```

## Áp dụng vào Corporate Website {#application}

Chọn một dòng trong bảng và giải thích từ URL đến HTML. Đánh dấu chỗ dịch vụ lấy dữ liệu. Đó là nơi tuần tới sẽ đổi cách đọc từ bộ nhớ sang SQL Server.

## Thực hành {#exercises}

Mở `http://localhost:5165/`. Trong **Network**, bật **Preserve log** và ghi mã trạng thái cho từng lượt.

| Lượt thử | Kết quả đúng | Khi khác dự kiến, xem ở đâu? |
|---|---|---|
| `/`, `/about`, `/articles`, `/articles/1` | Bốn trang đều trả 200 | Đường dẫn trên các action và tệp view tương ứng |
| `/articles/abc` | 404 trước khi vào `Detail` | Điều kiện `int` trong mẫu đường dẫn |
| `/articles/99` | Vào `Detail` rồi trả 404 | Kết quả `FindAsync` |
| `/articles?q=zzz` | 200, danh sách rỗng | Vòng lặp trong `Index.cshtml` |
| `/articles/3/edit`, gửi tên dài 121 chữ A | Biểu mẫu hiện lỗi, tên bài vẫn là Routing | `ModelState` trước `Rename` |
| Cũng trên bài 3, lưu `Bản thử MVC` | POST 302 rồi GET `/articles/3` trả 200 | `RedirectToRoute` sau khi ghi |

Tải lại trang chi tiết. Tên mới vẫn còn và `/articles/1` vẫn là Razor. Nếu tất cả đều đúng, giữ lại bảng kết quả để đối chiếu. Nếu có lỗi, sửa ở bản thực hành rồi chạy lại từ dữ liệu ban đầu.

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz21"}

## Debug và lỗi thường gặp {#debug}

Khi hai URL cùng 404, kiểm breakpoint Detail để biết routing hay lookup trả 404. Khi thấy 400 từ form, xem antiforgery và network cookies trước khi quy về Required.

## Tổng kết và nguồn {#summary}

Checklist D21 gồm bốn trang 200, route lỗi, ID thiếu, filter rỗng, validation giữ giá trị và PRG. Đối chiếu m03/solution/Web.

[Integration tests](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0)
