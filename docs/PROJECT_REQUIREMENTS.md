# Yêu cầu và tiêu chí nghiệm thu

## Mục tiêu bàn giao

Sau 8 tuần, người học có thể tiếp nhận một ticket Kentico MVC, tìm luồng xử lý trong solution, sửa hoặc thêm một feature, viết test và mô tả cách đưa thay đổi qua môi trường. Bài đánh giá dùng Corporate Website CMS để quan sát các kỹ năng đó. Ngôn ngữ chính là tiếng Việt, API và thuật ngữ giữ nguyên tiếng Anh.

Website cá nhân phục vụ đọc, luyện tập và theo dõi tiến độ. Capstone là ứng dụng .NET riêng chạy local hoặc trên sandbox có license. Authentication và SQL Server là nội dung capstone. Website học không yêu cầu đăng nhập hay database. Phạm vi P1 chỉ gồm thiết kế, chưa có bài học phát hành, source hay dịch vụ triển khai.

## Ma trận truy vết

| ID | Nhu cầu | Dấu hiệu đạt | Tài liệu sở hữu | Task chịu trách nhiệm |
|---|---|---|---|---|
| R01 | Người học và chương trình | Developer biết JS/TS/React, mới với C#/.NET/Kentico. Bốn buổi nhập môn C# trước D01 có tiến độ riêng. Tự học 48 buổi chính, 8 buổi đánh giá, tự do mở ngày bất kỳ. | [CURRICULUM](CURRICULUM.md) | PLAN-03, QA-02 |
| R02 | Mục tiêu đầu ra | Đọc C#, vận dụng OOP/generics/LINQ/async/DI, trace MVC, viết Razor và SQL, làm việc với nội dung, delivery, Page Builder, localization, caching, debug, test và phát hành. Có bài thực hành và phép kiểm tra cho từng nhóm. | [CURRICULUM](CURRICULUM.md) | W02-QA, W04-QA, W06-QA, W08-QA |
| R03 | Website tĩnh | Chạy qua HTTP local và static host, không cần backend, DB, tài khoản, API AI trả phí. Tải lại trực tiếp một bài dưới prefix của repository thành công. | [TECHNICAL_ARCHITECTURE](TECHNICAL_ARCHITECTURE.md) | APP-01, REL-01 |
| R04 | Vận hành nội dung | Markdown từng ngày, structured data cho hoạt động. Build phát hiện tham chiếu hỏng, thêm ngày qua lịch tuần và tệp nội dung, rồi build lại manifest mà không sửa application logic. | [CONTENT_SCHEMA](CONTENT_SCHEMA.md) | CONTENT-01, CONTENT-02 |
| R05 | Chất lượng tự học | Lý thuyết có động cơ và giới hạn, liên hệ JS khi phù hợp, sơ đồ có diễn giải, sample có môi trường/output, 2–4 bài tập có AC và lời giải, 5–10 câu quiz có giải thích từng lựa chọn, lỗi và nguồn. | [LESSON_TEMPLATE](LESSON_TEMPLATE.md) | PILOT-01, QA-02 |
| R06 | Tương thích | Trang giới thiệu ghi rõ track KX13 Core và ngày hết hỗ trợ 31/12/2026. Với bài có khác biệt, đối chiếu K12 MVC, KX13 MVC5, KX13 Core và Xperience by Kentico, kèm nguồn, ngày, hotfix và bằng chứng. Nhãn deprecation cần tuyên bố từ hãng. | [TECHNICAL_ARCHITECTURE](TECHNICAL_ARCHITECTURE.md) | PLAN-02, CMS-01, QA-02 |
| R07 | Dashboard | Hiển thị tổng/tuần, 48 bài và 8 buổi ôn riêng, điểm trung bình, thời gian, tiếp tục học và danh sách cần ôn. | [UI_UX_DESIGN](UI_UX_DESIGN.md) | DASH-01 |
| R08 | Roadmap và trang bài | 56 ngày có trạng thái, prerequisite/outcome, sidebar, breadcrumb, TOC, trước/sau, complete, bookmark, notes, resume vị trí. | [UI_UX_DESIGN](UI_UX_DESIGN.md) | UI-01, UI-02, STATE-01 |
| R09 | Exercise Center | Mở cùng bài tập theo ID từ bài hoặc center. Lọc bốn chiều, lưu trạng thái, ghi chú và code tự viết, mở hint/solution độc lập. | [UI_UX_DESIGN](UI_UX_DESIGN.md) | EX-01 |
| R10 | Quiz Center | Quiz bài, tuần, final. Đúng/sai, lý do từng lựa chọn, tổng điểm, retry và lịch sử review câu sai. | [CONTENT_SCHEMA](CONTENT_SCHEMA.md) | QUIZ-01, W08-QA |
| R11 | Project Workspace | 8 milestone liên tục, requirements, user stories, task, checklist, implementation guide và reference solution. Đủ feature trong bảng capstone. | [CAPSTONE_PROJECT](CAPSTONE_PROJECT.md) | PROJ-01 |
| R12 | Knowledge Base | Glossary, C#, LINQ, ASP.NET MVC, Razor, Kentico API cheat sheets, Common Errors, Version Compatibility Guide có liên kết ngược về bài. | [UI_UX_DESIGN](UI_UX_DESIGN.md) | KB-01, KB-02 |
| R13 | Search | Tìm title, theory, thuật ngữ, code, exercises và glossary. Hỗ trợ tiếng Việt không dấu và tên API nguyên vẹn, tới đúng mục. | [TECHNICAL_ARCHITECTURE](TECHNICAL_ARCHITECTURE.md) | CONTENT-02, SEARCH-01 |
| R14 | Lưu và chuyển thiết bị | LocalStorage có version, export/import JSON có preview, xác nhận và migration. Backup lỗi không hủy dữ liệu cũ; khi không lưu được còn xuất được phiên hiện tại. | [CONTENT_SCHEMA](CONTENT_SCHEMA.md) | STATE-01, BACKUP-01 |
| R15 | Giao diện và tiếp cận | Responsive, theme sáng/tối, keyboard, focus, sidebar thu gọn, code highlight/copy, sticky TOC, callout có chữ, accordion có nhãn. | [UI_UX_DESIGN](UI_UX_DESIGN.md) | UI-02, QA-01 |
| R16 | Thực hành code | Copy và chạy local, expected output có nhãn; external playground tùy chọn cho C# độc lập. Mọi thao tác cần CMS ghi điều kiện thực hiện. | [TECHNICAL_ARCHITECTURE](TECHNICAL_ARCHITECTURE.md) | PILOT-01, LAB-01, CMS-01 |
| R17 | Phát hành và kiểm chứng | CI tách build web, test .NET và bằng chứng CMS. Gói static không lộ secret hoặc thành phần bị hạn chế. Runbook phân biệt code, CI và staging. | [TESTING_STRATEGY](TESTING_STRATEGY.md) | OPS-01, QA-02, REL-01 |
| R18 | Bàn giao cho agent | 11 tài liệu, task có dependency/priority/status/AC, quy trình review từng bài, quy tắc đổi version và báo giới hạn môi trường. | [AGENTS](AGENTS.md) | PLAN-05, GATE-01 |

## Giả định và điều kiện phát hành

Khảo sát ngày 04/12/2026 tại thư mục D:\code\kentico-learning ban đầu trống và chưa có Git. Máy có Node.js 20.20.0, .NET SDK 8.0.415, 10.0.300, 10.0.401 và sqlcmd. Chưa xác nhận SQL Server instance, installer, hotfix của dự án hay quyền CMS. Xác minh các điều kiện đó ở SQL-01 và CMS-01. Chốt phiên bản Node tương thích toolchain tại APP-01 và ghi vào README cùng lockfile.

Nghiệm thu P1 bằng sự đầy đủ của đặc tả và quan hệ truy vết. Nghiệm thu sản phẩm ở P10 bằng test, lab và báo cáo giới hạn. Không coi đọc tài liệu là đã thao tác Page Builder hoặc phát hành sang instance thứ hai. Xem [kế hoạch theo phase](IMPLEMENTATION_PLAN.md), [backlog](TASKS.md) và [ma trận test](TESTING_STRATEGY.md).
