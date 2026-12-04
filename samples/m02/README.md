# M02 · ArticleService và repository

Starter giữ CLI ở M01 và ghép các phần thực hành D08–D13 vào một project để chẩn đoán. Có hai lỗi có chủ đích ở thứ tự khi hòa điểm và đường truyền token. Mở kho trong starter bằng `dotnet run --project starter`, kiểm tra list, add, edit và find. Chạy `dotnet test starter-tests/Checks.csproj` để tái hiện. Sau khi sửa token và ThenBy trong starter, chạy lại test trước khi đọc reference. Để thực hành tách lớp, tạo ba project Domain, Services và Cli. Di chuyển Article và ArticleStore nguyên trạng vào Domain, giữ vòng lệnh editor trong Cli. Thêm ProjectReference từ Services tới Domain, từ Cli tới Services. Đặt contract IArticleRepository và ArticleService ở Services. Đăng ký implementation ở Cli. Thêm project kiểm thử tham chiếu Services.

## Chạy và nghiệm thu

Từ thư mục chứa global.json, chạy `dotnet build solution/Corporate.slnx`, `dotnet test solution/Corporate.slnx` và `dotnet run --project solution/Cli`. Lần đầu restore cần truy cập nuget.org. Các lệnh nhập trong cùng phiên:

| Lệnh | Kết quả mong đợi |
|---|---|
| list | Cả ba bài editor nhìn thấy |
| page 1 1 | 1 \| Razor |
| page 2 1 | 3 \| Routing |
| page 1 3 RAZ | 1 \| Razor |
| page 3 1 | EMPTY |
| page 0 1 | PAGE |
| cancel 1 2 | CANCELED |
| edit 3 Routing mới | UPDATED |
| page 1 3 mới | 3 \| Routing mới |

Ghi kết quả trước khi xem reference. Trong solution, test ListingFiltersBeforeStablePaging dùng fake có hai article trùng title, rank hòa và draft có rank cao. Test CancelsPendingRepositoryRead giữ request đang đợi cho đến khi caller hủy. Kho RAM trở về seed khi khởi động lại. Từ khóa và phân trang trong milestone này chạy trên dữ liệu trong bộ nhớ.
