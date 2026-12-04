# Kế hoạch triển khai và điều kiện chuyển phase

**P1 đã được duyệt. P2–P8 đã triển khai.** Giáo trình D01–D56 và tám milestone đã qua kiểm thử theo phạm vi local, fixture và build API tương ứng. Các ca runtime CMS, staging và thời lượng thực tế có điều kiện nghiệm thu riêng. Xem [backlog](TASKS.md). Hai task đầu của P9 là KB-01 và PROJ-01. Tám tuần là lịch học của người dùng, không phải ước lượng thời gian phát triển. Bắt đầu đọc từ [yêu cầu](PROJECT_REQUIREMENTS.md), lấy task theo [backlog](TASKS.md). Thực hiện dọc một bài thật trước khi mở rộng số lượng nội dung.

## P1 · Chốt kế hoạch

- **Mục tiêu và phạm vi.** Truy vết brief, khóa thiết kế, nguồn và mô hình đánh giá. Phạm vi chỉ gồm tài liệu.
- **Đầu vào.** Brief, khảo sát thư mục và tài liệu chính thức.
- **Công việc.** PLAN-01, PLAN-02, PLAN-03, PLAN-04, PLAN-05, GATE-01.
- **Tệp tạo hoặc sửa.** `PROJECT_REQUIREMENTS.md`, `TECHNICAL_ARCHITECTURE.md`, `CURRICULUM.md`, `CAPSTONE_PROJECT.md`, `CONTENT_SCHEMA.md`, `LESSON_TEMPLATE.md`, `UI_UX_DESIGN.md`, `TESTING_STRATEGY.md`, `IMPLEMENTATION_PLAN.md`, `TASKS.md`, `AGENTS.md`, `docs/`.
- **Bàn giao.** Bộ 11 Markdown để chủ dự án duyệt.
- **Cách thử và tiêu chí chấp nhận.** Đếm 56 ID ngày, kiểm tra milestone, liên kết, dependency và tệp. Chưa tạo source.
- **Definition of Done.** Bộ tài liệu nhất quán và đã bàn giao. GATE-01 ghi riêng quyết định bước sang P2.

## P2 · Tạo nền tảng và compiler

- **Mục tiêu và phạm vi.** Thiết lập React, TypeScript strict, Vite và pipeline kiểm tra quan hệ nội dung.
- **Đầu vào.** P1 và GATE-01.
- **Công việc.** APP-01, CONTENT-01, CONTENT-02.
- **Tệp tạo hoặc sửa.** `package.json`, `src/`, `vite.config.ts`, `scripts/content/`, `tests/content/`, `content/`.
- **Bàn giao.** Toolchain có lockfile, schema, manifest, payload bài và search index.
- **Cách thử và tiêu chí chấp nhận.** Chạy fixture đúng/sai, build hai lần và so thứ tự manifest. Asset hoạt động dưới subpath.
- **Definition of Done.** Thêm bài từ dữ liệu mà không chỉnh UI. Có thông báo lỗi kèm nguồn.

## P3 · Chứng minh giao diện bằng bài LINQ

- **Mục tiêu và phạm vi.** Biên soạn D09 trước để kiểm tra toàn bộ trải nghiệm đọc. Xây shell, roadmap, trình đọc.
- **Đầu vào.** P2.
- **Công việc.** LAB-01, PILOT-01, UI-01, UI-02.
- **Tệp tạo hoặc sửa.** `global.json`, `content/week-02/day-09.md`, `samples/`, `content/quizzes/`, `content/exercises/`, `src/pages/`, `src/components/lesson/`, `src/layouts/`, `src/styles/`, `src/pages/roadmap/`.
- **Bàn giao.** Một bài hoàn chỉnh và giao diện có thể dùng bằng bàn phím.
- **Cách thử và tiêu chí chấp nhận.** Chạy sample D09, kiểm tra mobile, desktop, focus, theme, copy và điều hướng.
- **Definition of Done.** Từ roadmap mở được mục cụ thể trên bài thật. Những ngày chưa viết chỉ xuất hiện trong mục lục dự kiến khi phát triển.

## P4 · Hoàn thiện phiên học cá nhân

- **Mục tiêu và phạm vi.** Làm quiz, bài tập, tìm kiếm, thống kê, ghi chú, timer và backup.
- **Đầu vào.** P2–P3.
- **Công việc.** STATE-01, QUIZ-01, EX-01, DASH-01, BACKUP-01, SEARCH-01, PILOT-02.
- **Tệp tạo hoặc sửa.** `src/services/progress/`, `tests/progress/`, `src/features/quiz/`, `tests/quiz/`, `src/features/exercises/`, `src/pages/dashboard/`, `src/services/timer/`, `src/features/backup/`, `tests/backup/`, `src/features/search/`, `tests/search/`, `tests/e2e/`, `content/week-02/`.
- **Bàn giao.** Luồng học D09 hoạt động từ đầu đến lần mở sau.
- **Cách thử và tiêu chí chấp nhận.** Unit test scoring, persistence và timer. E2E retry, import lỗi, reload, review câu sai.
- **Definition of Done.** Pilot thực hành trong 120 phút, ghi nhận thời gian thực, sửa các điểm khiến người học bị kẹt trước khi nhân rộng.

## P5 · Biên soạn tuần 1–2

- **Mục tiêu và phạm vi.** Dùng lại SDK, runner và seed đã kiểm ở P3 để phát triển CLI thành service có DI. Tích hợp lại D09 đã viết; không nhân bản bài.
- **Đầu vào.** P2–P4, có SDK.
- **Công việc.** Chuẩn bị lab, soạn và review từng ngày theo backlog, kiểm tra mạch hai tuần. Các task gồm W01-D01, W01-D02, W01-D03, W01-D04, W01-D05, W01-D06, W01-QA, W02-D08, W02-D09, W02-D10, W02-D11, W02-D12, W02-D13, W02-QA.
- **Tệp tạo hoặc sửa.** `content/week-01/`, `content/week-02/`, `content/exercises/`, `content/quizzes/`, `content/projects/`, `samples/`.
- **Bàn giao.** 12 bài chính, hai review, M01–M02, seed và regression tests.
- **Cách thử và tiêu chí chấp nhận.** Build và chạy sample .NET trên seed xác định, đối chiếu output, quiz và checklist.
- **Definition of Done.** D01–D14 đạt review kỹ thuật và sư phạm; M02 bắt đầu được từ M01.

## P6 · Biên soạn tuần 3–4

- **Mục tiêu và phạm vi.** Chuyển service sang MVC, SQL Server, EF Core, validation và quyền.
- **Đầu vào.** P5 cho tuần MVC. SQL Server cần từ D22 để chạy lab SQL.
- **Công việc.** Chuẩn bị lab, soạn và review từng ngày theo backlog, kiểm tra mạch hai tuần. Các task gồm SQL-01, W03-D15, W03-D16, W03-D17, W03-D18, W03-D19, W03-D20, W03-QA, W04-D22, W04-D23, W04-D24, W04-D25, W04-D26, W04-D27, W04-QA.
- **Tệp tạo hoặc sửa.** `content/week-03/`, `content/week-04/`, `content/exercises/`, `content/quizzes/`, `content/projects/`, `samples/`.
- **Bàn giao.** 12 bài chính, hai review, M03–M04 và hướng dẫn dựng database riêng.
- **Cách thử và tiêu chí chấp nhận.** Test 200/404, POST sai/đúng, quyền editor, CRUD sau restart và migration trên SQL Server.
- **Definition of Done.** Mỗi bài đủ thời lượng, review có bằng chứng. Phần SQL thiếu môi trường phải còn mở trong checklist.

## P7 · Biên soạn tuần 5–6

- **Mục tiêu và phạm vi.** Thay nguồn đọc qua adapter, thêm routing, query, preview, cache và culture.
- **Đầu vào.** P6, xác định tình trạng sandbox.
- **Công việc.** Chuẩn bị lab, soạn và review từng ngày theo backlog, kiểm tra mạch hai tuần. Các task gồm CMS-01, W05-D29, W05-D30, W05-D31, W05-D32, W05-D33, W05-D34, W05-QA, W06-D36, W06-D37, W06-D38, W06-D39, W06-D40, W06-D41, W06-QA.
- **Tệp tạo hoặc sửa.** `content/week-05/`, `content/week-06/`, `content/exercises/`, `content/quizzes/`, `content/projects/`, `samples/`, `content/compatibility/`.
- **Bàn giao.** 12 bài chính, hai review, M05–M06, ma trận API theo runtime và lab thay thế.
- **Cách thử và tiêu chí chấp nhận.** Compile phần khả thi, chạy contract trên fixture, chạy ca public/editor khi có instance.
- **Definition of Done.** Có nguồn cho từng API, mọi ca runtime còn thiếu có nhãn và hướng dẫn nghiệm thu lại.

## P8 · Biên soạn tuần 7–8

- **Mục tiêu và phạm vi.** Page Builder, Form Builder, sửa lỗi thực tế, release và final assessment.
- **Đầu vào.** P7.
- **Công việc.** Chuẩn bị lab, soạn và review từng ngày theo backlog, kiểm tra mạch hai tuần. Các task gồm OPS-01, W07-D43, W07-D44, W07-D45, W07-D46, W07-D47, W07-D48, W07-QA, W08-D50, W08-D51, W08-D52, W08-D53, W08-D54, W08-D55, W08-QA.
- **Tệp tạo hoặc sửa.** `content/week-07/`, `content/week-08/`, `content/exercises/`, `content/quizzes/`, `content/projects/`, `samples/`.
- **Bàn giao.** 12 bài chính, một review, một final, M07–M08 với rubric và runbook. D55 có quiz ôn tuần 8 ngoài quiz bài. D56 có đề final riêng.
- **Cách thử và tiêu chí chấp nhận.** Ráp landing page, thử form, regression test và dry run checklist phát hành.
- **Definition of Done.** Đủ năm widget và feature matrix. Phân biệt mọi bằng chứng local, CMS và staging.

## P9 · Hoàn chỉnh tài sản dùng chung

- **Mục tiêu và phạm vi.** Nối milestone, reference solution, thuật ngữ, cheat sheets, lỗi và compatibility.
- **Đầu vào.** P5–P8.
- **Công việc.** KB-01, PROJ-01, KB-02.
- **Tệp tạo hoặc sửa.** `content/glossary/`, `content/cheat-sheets/`, `src/pages/projects/`, `content/projects/`, `samples/`, `src/pages/knowledge/`, `tests/search/`.
- **Bàn giao.** Project Workspace, Knowledge Base và chỉ mục tích hợp.
- **Cách thử và tiêu chí chấp nhận.** Đi từ M01 tới M08, kiểm tra anchor tìm kiếm và đối chiếu source với snippet.
- **Definition of Done.** Mỗi feature có chủ sở hữu, ngày học, acceptance và source tham chiếu.

## P10 · Kiểm thử và bàn giao phát hành

- **Mục tiêu và phạm vi.** Kiểm tra chất lượng cả khóa, accessibility và deploy frontend static.
- **Đầu vào.** P4 và P8–P9.
- **Công việc.** QA-01, QA-02, REL-01.
- **Tệp tạo hoặc sửa.** `tests/e2e/`, `tests/a11y/`, `tests/content/`, `samples/`, `content/`, `README.md`, `.github/workflows/`.
- **Bàn giao.** Báo cáo test, README, pipeline kiểm tra và artifact dist.
- **Cách thử và tiêu chí chấp nhận.** Chạy test sạch, thử hosting dưới prefix, restore backup và kiểm quyền truy cập asset.
- **Definition of Done.** Bản build không chứa bí mật hoặc lab có hạn chế phân phối. Công khai lỗi còn lại và bằng chứng chưa có.

## Quản lý dependency và rủi ro

Nếu thiếu điều kiện chạy SQL/Kentico, hoàn tất phần độc lập, ghi rõ ca chưa chạy và điều kiện mở lại. Không đổi nhãn test để vượt gate. Không chờ license để viết giao diện học hoặc bốn tuần đầu. Đổi track chính khi có thông tin dự án thật cần cập nhật ma trận, ngày chịu ảnh hưởng, sample và rubric trong cùng thay đổi. Khi bài vượt 120 phút, chuyển challenge ra ngoài phần bắt buộc và chạy lại pilot.
