# M07 · Page Builder và Contact Form

Mở terminal trong thư mục của ngày học, cạnh global.json. Chạy `dotnet run --project m07/solution/Site -- --urls http://127.0.0.1:5168`. Khi chạy trong repo, thêm samples/ vào đầu đường dẫn. Mở /vi-VN/landing, /vi-VN/landing?alternate=true và /vi-VN/content. Mẫu dùng hai culture và mạch đọc public từ M05–M06. Giữ nguyên thư mục m02, m05, m06 và m07 trong cùng thư mục của ngày học để ProjectReference hoạt động.

```text
Page
└── Template Landing hoặc Content
    └── Editable area corporate-main
        ├── Section hero
        │   ├── Zone lead  → Hero A
        │   └── Zone aside → Hero B, có ảnh
        ├── Section information
        │   ├── Zone story   → Image and Text
        │   └── Zone actions → FAQ, CTA
        └── Section listing
            └── Zone main → Article Listing
Contact Form là vùng dưới landing trong fixture.
```

Editable area là điểm gắn trong template. Section tổ chức các zone. Zone giữ danh sách widget theo thứ tự. Đọc các thuộc tính data-area, data-section, data-zone và data-widget trong HTML để đối chiếu sơ đồ. Hai template là hai cấu hình fixture cố định. Biến alternate tạo cấu hình đọc khác để kiểm DOM và thứ tự đọc, còn thao tác chuyển vị trí trong admin cần sandbox.

Fixture nhận **dữ liệu giả**. Thử email sai, chủ đề không thuộc lựa chọn rồi một lần gửi hợp lệ. Ca đúng redirect đến trang receipt. Inbox ở RAM và mất dữ liệu sau restart. D49 kiểm 5 widget, ảnh/ALT, điều hướng, vị trí form và log submission.

## Hồ sơ kiểm năm widget

| Widget | Ca đã thiết kế cho fixture | Ca cần sandbox |
|---|---|---|
| Hero Banner | Hai title độc lập, một instance không có ảnh và một instance có ALT | Thêm hai instance và lưu/reload props · PB-02 |
| FAQ | Hai cặp hỏi đáp giữ thứ tự đã cấu hình | Dialog lưu giá trị theo thứ tự · PB-02 |
| CTA | Link local hợp lệ hoạt động, target trống không render anchor | Chọn và đổi đích bằng editor/selector · PB-02 |
| Image and Text | ALT và thứ tự DOM, ảnh không tràn ở viewport hẹp | Di chuyển widget qua hai zones rồi reload · PB-03 |
| Article Listing | Giới hạn số bài, ID draft vắng, cùng dữ liệu M05–M06 | Lưu limit/category và kiểm visitor/editor · PB-04 |

## Nhánh sandbox Xperience 13

Dùng [CMS-01](../lab-notes/KX13.md) để xác định môi trường. `dotnet build m07/kentico/BuilderBridge.csproj` kiểm thuộc tính đăng ký, form component và Razor với WebApp 13.0.219. Trong live site đã tích hợp Kentico, tham chiếu assembly, đăng ký application part hoặc đặt source/Views đúng vị trí theo cấu trúc host. Bật Page Builder bằng UsePageBuilder tại chỗ AddKentico của host trước bước map routes. Bố trí page builder styles/scripts trong layout và khởi tạo page context khi dùng route tùy chỉnh. Chọn template, tạo một editable area corporate-main rồi thêm section hai cột và năm widget.

Các thuộc tính FAQ có hai cặp hỏi/đáp theo thứ tự. Hero, Image and Text và CTA có input đường dẫn local trong bridge. Khi dùng selector Kentico, lưu giá trị tham chiếu theo dạng selector quy định rồi resolve trên host. D45 ghi riêng ca mở dialog, chọn, lưu lại, mở lại và hành vi đích thiếu. Với Contact Form, tạo form trong Form Builder, thêm Corporate.Topic cùng email và nội dung, bật field Required, chèn Form widget và kiểm đúng một submission trong administration.

[Page Builder](https://docs.kentico.com/13/developing-websites/page-builder-development) · [Widget properties](https://docs.kentico.com/13/developing-websites/page-builder-development/developing-widgets/defining-widget-properties) · [Form components](https://docs.kentico.com/13/developing-websites/form-builder-development/developing-form-components)
