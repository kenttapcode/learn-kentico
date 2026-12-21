# M06 · Feature nội dung động

Mỗi thư mục thực hành tuần 6 chứa domain và seed M05, service Core và project Web của M06. Từ thư mục có global.json, chạy `dotnet run --project m06/solution/Web -- --urls http://127.0.0.1:5167`. Trong repo thêm samples/ vào đầu đường dẫn.

| URL | Kết quả mong đợi |
|---|---|
| /vi-VN | Menu Giới thiệu trước Bài viết |
| /vi-VN/articles?category=web&page=1 | ID 7 và 1 |
| /vi-VN/articles?category=web&page=2 | ID 3, URL giữ category |
| /vi-VN/articles?q=none-none | Trạng thái rỗng |
| /vi-VN/articles/razor | Breadcrumb 10 → 11 → 1, SEO fallback, ảnh fallback |
| /en-US/articles/razor | Razor guide |
| /vi-VN/articles/preview | 404 cho khách |
| /fr-FR/articles/razor | 404 theo policy fixture |

Chạy `dotnet test m06/solution/Checks` để thử quan hệ cha/con, filter, keyword, cache và quy tắc editor/public. Fixture test gọi Preview trực tiếp qua service. Controller công khai xử lý Published cho cả hai culture. Invalidation trong test gọi theo site/culture sau mô phỏng publish; khi nối Kentico, đối chiếu dummy key và preview bằng checklist KX13, vì cơ chế fixture chạy độc lập.
