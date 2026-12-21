# D56 · Ticket bàn giao

Làm trên bản sao thư mục d56 trong 120 phút. Rubric 100 điểm gồm trace 20, feature và sửa lỗi 25, test ca biên 20, hiểu public/preview/culture và version 15, runbook/rollback 10, quiz cuối 10. Mốc tự đánh giá là 75/100.

1. Trace một GET /en-US/landing?category=web tới CategoryArticles, ContentFeatures và Razor. Ghi cách tham số category và culture ảnh hưởng dữ liệu.
2. Tái hiện ticket một bài lọt vào related của chính nó. Tạm bỏ điều kiện loại ID trong bản làm việc, chọn ca test hiện có hoặc thêm case riêng, ghi log đỏ. Sửa và nộp patch, log xanh. Kiểm cả bài có tiêu đề trùng.
3. Chọn một ca chưa có ở câu trên, ví dụ category CMS trả đúng một dòng ở vi-VN hoặc không tìm thấy bài ở en-US. Viết test có thể chạy lại và ghi expected output.
4. Lập kế hoạch đưa thay đổi Razor, cấu hình Page Type và bài vừa publish qua dev/staging. Có thứ tự, cùng hotfix, backup, smoke tests, rollback và người quyết định. Đánh dấu từng bước CMS chưa có sandbox.

Trong bản sao seed, thêm một bài public cùng category web, rank 20 và ID 9. Tự dự đoán các ID của related khi mở ID 7 và limit bằng 2, rồi viết assertion trước khi chạy. Giữ bản seed gốc để chạy bộ hồi quy.

Nộp bản đồ request, patch, hai log và runbook. Dành 20 phút trace, 40 phút sửa ticket và kiểm thử, 20 phút release plan, 20 phút quiz và 20 phút đối chiếu bằng chứng.
