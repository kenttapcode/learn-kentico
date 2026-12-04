# LINQ trên collection · Lab ngày 9

Cài .NET SDK 10.0.401 hoặc bản vá mới hơn trong cùng feature band. Mở terminal trong thư mục chứa starter và shared. Với bản tải từ website, giải nén toàn bộ trước khi chạy.

```sh
dotnet --version
dotnet run --project starter
```

Kết quả ví dụ là `Routing, Razor`. Mở `starter/Listing.cs` trong IDE. Hai method trả mảng trống để bạn có thể build và kiểm tra điểm xuất phát.

```sh
dotnet run --project starter -- check-ids
dotnet run --project starter -- check-cards
dotnet run --project starter -- listing
```

Lệnh check trả exit code 1 khi còn ca FAIL, 0 khi mọi ca PASS. Lệnh listing sau khi hoàn thành in ba dòng:

```text
1, 3
1 | Razor
3 | Routing
```

Trong repository, thay starter bằng solution để chạy bản tham chiếu với chính runner và seed này. Bản tải cho người học chỉ gồm starter, shared, global.json và hướng dẫn.
