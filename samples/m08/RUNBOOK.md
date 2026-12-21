# Runbook · Corporate Website CMS · M08

Mẫu vận hành cho cặp sandbox dev và staging đã được cấp. Đội triển khai điền URL, phiên bản build, package/hotfix admin và live site, SQL server/DB alias được phép, thời gian, backup ID và người quyết định rollback. DEV là nguồn cho schema/code đã duyệt và nội dung đã được editor phê duyệt. STAGING là đích kiểm. Dừng khi package hoặc database không cùng hotfix, quyền chưa rõ hoặc backup chưa kiểm phục hồi. Dữ liệu mẫu dùng bản fixture độc lập.

| Thay đổi | Kênh | Artifact và xác minh |
|---|---|---|
| Razor, C#, static assets và cấu hình theo môi trường | Build và deploy code | Package live site từ commit đã duyệt. Artifact admin riêng nếu code, hotfix hoặc cấu hình hosting yêu cầu. Kiểm hash, TFM, bindings và health check. Secret cung cấp từ môi trường. |
| Page type, field và object cấu hình được Kentico CI hỗ trợ | Kentico CI | Commit các file CIRepository đã review. Kiểm allowlist và diff xóa/đổi code name. Snapshot và restore theo công cụ đúng hotfix sau backup trên đích. |
| Bài đã publish hoặc media/object hỗ trợ của lần phát hành | Content staging | Chọn task theo phạm vi và culture, kiểm dependency thứ tự. Review thao tác đồng bộ và đối chiếu trên đích. |

Kentico CI trong cấu hình installer mặc định lưu XML tại `CMS/App_Data/CIRepository` ở dự án administration. Xác nhận path thực nếu host có cấu hình riêng. [Thiết lập Kentico CI](https://docs.kentico.com/13/developing-websites/setting-up-continuous-integration)

## Thứ tự thực hiện

1. Ghi phiên bản và manifest, chạy build và test từ checkout sạch. Xác minh thay đổi schema có tương thích trong cửa sổ phát hành. Nếu không, đặt maintenance window được phê duyệt. Tách ba gói artifacts và xem xét mỗi object/content chỉ có một cơ chế vận chuyển cho lần phát hành.
2. Sao lưu database và snapshot artifact hiện hành. Ghi cách giữ cấu hình môi trường, files/media, license do môi trường cung cấp và bản backup đủ khôi phục. Diễn tập restore trên sandbox tách biệt. Khóa thay đổi editor trong cửa sổ đồng bộ nếu release có ghi database.
3. Triển khai artifact code lên đích theo chiến lược schema đã xác nhận, giữ instance không nhận traffic nếu đang chờ schema. Với thay đổi object, review CIRepository và dùng tool restore đúng bản cho đối tượng được chấp thuận. Kiểm object tồn tại và generated fields tương ứng trước khi mở route. Kéo hoặc đồng bộ content staging sau schema, kiểm task dependency và người phê duyệt.
4. Smoke test public Home/About/Listing/Detail, 404, hai culture, ảnh fallback, template, năm widget và category filter. Smoke test editor có quyền vào page, thêm/xóa một widget trên trang thử, lưu hai instance có giá trị khác, preview, publish, kiểm invalidation và đúng một Contact Form submission giả. Lưu log có mã request, thời điểm, artifact hash và kết quả.
5. Nếu smoke test sai quyền, draft lọt public, form mất dữ liệu, route sai hoặc có lỗi hệ thống, dừng rollout và giữ evidence. Người phụ trách phát hành cùng chủ dữ liệu chọn rollback. Với code tương thích schema, quay lại artifact cũ và kiểm lại. Nếu object/content thay đổi không tương thích, xử lý theo kế hoạch backup đã thử với chủ dữ liệu, ghi các thay đổi kể từ snapshot và điểm khôi phục. Chạy lại smoke tests và ghi quyết định mở traffic.

## Diễn tập fixture

Chạy `dotnet publish m08/solution/Site -c Release -o ./fixture-release` từ bản sao của thư mục ngày học. Tạo manifest bằng Get-FileHash, ghi các file Published site và release config đã dùng. Mở artifact trên loopback, chạy URL trong README và ghi kết quả. Khi mô phỏng rollback, dừng process candidate rồi mở artifact baseline đã lưu ở thư mục khác. Cách thử này xác nhận gói app fixture; CI, staging, backup/restore và admin/live site thật còn thuộc bảng sandbox.

[Kentico CI](https://docs.kentico.com/13/developing-websites/setting-up-continuous-integration) · [Content staging](https://docs.kentico.com/13/deploying-websites/content-staging) · [Deploying websites](https://docs.kentico.com/13/deploying-websites)
