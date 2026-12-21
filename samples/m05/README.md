# M05 · Mô hình nội dung và adapter

Từ thư mục của ngày học, cạnh global.json, chạy `dotnet run --project m05/solution/Trace -- tree`. Khi chạy trực tiếp trong repo, thêm samples/ trước đường dẫn. Các lệnh còn lại là model, map, retrieve và media. Cây có hai culture, hai site, một node ẩn, draft ID 2 và draft chồng lên bản đã publish ID 1. ArticleService và contract đến từ M02 bằng ProjectReference.

| Lệnh | Kiểm đầu ra |
|---|---|
| tree | Root ID 10, About 12, Articles 11, Article 1 dưới parent 11 |
| model | Title và CategoryCode bắt buộc, media và SEO tùy chọn |
| map | Đổi title của ID 1 thành Razor mới, SEO fallback theo title |
| retrieve | 7,1 vì ID 7 có rank 20, ID 1 thắng khóa phụ, draft bị loại |
| media | Public Razor, preview fixture Razor · bản nháp, chưa có ảnh |

Ở IIS sử dụng installation riêng đã được chủ lab xác nhận. Từ D29 đọc [báo cáo CMS-01](../lab-notes/KX13.md). Với branch live, giữ generated classes trong project riêng và map ở adapter. Tạo page type Learning.Article với Title, Rank và các field nêu trên. Tạo child pages dưới alias path /Articles và dùng menu Code để kiểm code name. m05/kentico/KenticoBridge.csproj là project thử biên dịch API. Đưa adapter vào live site Core có Kentico context rồi chạy checklist. Package trong live site phải khớp hotfix admin và database. Các thao tác cài đặt, quyền, preview và publish chỉ ghi đạt khi có bằng chứng trên instance.
