# M03 · Corporate Website MVC

Từ thư mục của ngày học, cạnh global.json, chạy `dotnet run --project m03/starter/Web -- --environment Development --urls http://localhost:5165`. Trong repository, thêm `samples/` trước đường dẫn m03. Starter Home tham chiếu project Services của M02 bằng ProjectReference. ZIP có cả Services và Domain của M02 để build độc lập.

Mở http://localhost:5165/. Terminal ghi các mốc 1 request, 2 controller, 3 Razor và 4 response, cùng mã trace. Nếu dùng IDE, đặt breakpoint ở HomeController.Index, ArticleService.PageAsync và dòng Logger trong Index.cshtml. Khi Razor được thực thi, action đã trả ViewResult. Browser nhận HTML có Razor đứng trước Routing, ID 2 là draft nên vắng khỏi Home.

Các thư mục d16 đến d20 đều có m03/practice/Web với các phần cần làm riêng cho từng ngày. Chạy dotnet run --project m03/practice/Web -- --environment Development --urls http://localhost:5165. Làm trong thư mục làm việc riêng và giữ các thay đổi. Project solution chứa các bước đã hoàn thiện để đối chiếu hoặc khôi phục khi bỏ lỡ một ngày. Chạy `dotnet run --project m03/solution/Web -- --environment Development --urls http://localhost:5165` sau khi dừng starter.

## Kiểm nhanh

| Request | Kết quả |
|---|---|
| GET / và /about | 200, dùng cùng điều hướng |
| GET /articles?q=raz | 200, chỉ Razor |
| GET /articles?q=xxy | 200, có heading và trạng thái rỗng |
| GET /articles/1 | 200 |
| GET /articles/2, /articles/99, /articles/abc | 404 |
| GET /articles/1/edit | Form có trường Title và token |
| POST form với tiêu đề rỗng | 200, thông báo validation và bài vẫn giữ tên cũ |
| POST form với tên hợp lệ | 302 đến /articles/1. Refresh GET giữ cùng giá trị |
 
Tuần 3 dùng kho RAM, khởi động lại sẽ nạp seed. Form editor được dùng để thực hành binding và PRG trên localhost. D26 đưa quyền editor vào ứng dụng tuần 4.
