# M04 · SQL Server và MVC

## Database riêng cho lab

Trên Windows dùng SQL Server LocalDB hoặc SQL Server Developer với tài khoản có quyền tạo database. Từ thư mục của ngày học, cạnh global.json, kiểm tra `SqlLocalDB info`. Nếu cần tạo instance riêng, chạy `SqlLocalDB create P6KenticoLearning 17.0 -s`. Dùng SSMS với Windows Authentication để xem hai database. Các lệnh dưới đây dùng sqlcmd, Windows Authentication và tin chứng chỉ cho LocalDB trong lab.

```powershell
$labServer = '(localdb)\P6KenticoLearning'
sqlcmd -S $labServer -E -C -b -i data/create-lab-databases.sql
sqlcmd -S $labServer -E -C -b -d CorporateSqlLab -i m04/sql/01-schema-seed.sql
sqlcmd -S $labServer -E -C -b -d CorporateSqlLab -i m04/sql/02-counts.sql
sqlcmd -S $labServer -E -C -b -d CorporateSqlLab -i m04/sql/03-editor-list.sql
```

Dùng D22 cho CorporateSqlLab. Script schema chỉ chạy trên DB đúng tên và giữ bảng cũ nếu đã chạy. Đối chiếu Web 2, CMS 0, News 0. CorporateMvcLab nhận riêng migration EF ở D23. Cả hai dùng cùng seed cho Category và Article.

## Chạy ứng dụng MVC từ ngày 23

Ngày 22 dừng ở phần SQL phía trên. Từ ngày 23, mở PowerShell ở thư mục của ngày học và chạy từng dòng bên dưới. Khi chạy trực tiếp từ repository, thêm samples/ trước các đường dẫn đến project và script. Đặt hai mật khẩu ngẫu nhiên chỉ dùng trong shell hiện tại. Người dùng `reader` mang role Reader, `editor` mang role Editor. Tài khoản lab dùng cho localhost.

```powershell
$env:ConnectionStrings__Corporate = 'Server=(localdb)\P6KenticoLearning;Database=CorporateMvcLab;Integrated Security=True;TrustServerCertificate=True'
$env:LabAccounts__EditorPassword = [guid]::NewGuid().ToString('N')
$env:LabAccounts__ReaderPassword = [guid]::NewGuid().ToString('N')
dotnet run --project m04/solution/Web -- --migrate
dotnet run --project m04/solution/Web -- --show-query
dotnet run --project m04/solution/Web -- --environment Development --urls http://localhost:5166
```

Trước khi chạy lệnh cuối, xem giá trị của `$env:LabAccounts__EditorPassword` hoặc `$env:LabAccounts__ReaderPassword` trong chính cửa sổ PowerShell riêng tư đó để dùng tại `http://localhost:5166/account/login`. Không đưa mật khẩu vào ghi chú hay ảnh chụp. Khi cần khởi động lại, dừng web bằng Ctrl+C rồi chạy lại riêng lệnh cuối trong cùng cửa sổ để giữ các biến môi trường. Từ trang Articles, thử mở link sửa khi là guest, reader và editor. Với editor, mở /editor/articles/new, tạo draft ID mới, sửa tiêu đề, dừng và chạy lại app để đối chiếu giá trị. Sau đó xóa draft vừa tạo từ form Edit và kiểm bài seed ID 1 vẫn còn. Trang /articles chỉ hiển thị public. /account hiển thị số lượt mở trong session. Role đọc từ claims trong auth cookie. Session trong sample dùng bộ nhớ tiến trình.

`--migrate` áp dụng migration InitialLab để tạo schema và seed trong CorporateMvcLab. Lệnh chỉ chấp nhận tên database lab này. Lần restore đầu cần NuGet. `--show-query` in SQL của một truy vấn EF riêng dùng để quan sát filter và sort tại nguồn. Trong ArticleService M02, adapter hiện nạp và map các hàng trước khi service lọc, sắp và phân trang trong RAM.

## Kiểm chứng

Chạy `dotnet test m04/solution/Checks` để kiểm domain và case gọi ArticleService đúng token. Từ repo, sau khi build website, chạy `npm run test:mvc` để kiểm các thư mục thực hành bằng HTTP. Với ca SQL và EF thật, đặt `P6_SQL_SERVER` trỏ đến instance lab trước khi chạy. Test kiểm một draft sinh riêng, giữ nguyên seed và không chạy drop database.
