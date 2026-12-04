# Kentico MVC Interactive Learning Platform

Nền tảng tự học bằng tiếng Việt cho developer biết JS/TS và React. Roadmap có lịch 56 ngày. Giáo trình 56 ngày đã có đủ 48 bài chính, 7 buổi ôn và một final assessment, cùng tám milestone Corporate Website CMS. Tiến độ, vị trí đọc, ghi chú, code bài tập và từng lần nộp quiz được lưu bằng LocalStorage. Nút **Học tiếp** mở bài và đoạn đang đọc.

## Chạy local

Dùng Node.js 20.20.0 và npm 10.8.2 để tái tạo môi trường đã kiểm. Chạy các lệnh ở gốc repository.

```sh
npm ci
npm run dev
```

| Lệnh | Kết quả |
|---|---|
| `npm run typecheck` | TypeScript strict cho app, compiler và test |
| `npm run content:check` | Kiểm dữ liệu hiện có, lịch và tất cả tham chiếu, không ghi output |
| `npm test` | Kiểm compiler, scoring, chỉ số Dashboard, timer, khôi phục tiến độ, backup và tìm kiếm |
| `npm run build` | Build preview tĩnh vào `dist/`, cho phép ngày đang chờ biên soạn |
| `npm run preview` | Mở bản dist bằng HTTP local |
| `npm run build:release` | Chỉ build khi đủ bài, milestone và quiz đúng lịch, cùng snapshot tương ứng |
| `npm run content:check -- --release` | Kiểm quy tắc release riêng, không build frontend |

Base tương đối giúp phục vụ cùng bản dist ở root hoặc dưới prefix của repository. Chỉ đưa nội dung dist lên static host. [Hướng dẫn Vite về base](https://vite.dev/guide/build.html#public-base-path).

## Dùng thử bài LINQ

Chọn **Bắt đầu ngày 1** ở trang đầu. Để đi thẳng tới bài LINQ, mở `/#/lesson/d09?section=examples` trên server local. Tải ZIP ngay đầu bài, giải nén rồi chạy `dotnet run --project starter`. Xem [hướng dẫn lab và lệnh kiểm](samples/m02/day-09/README.md). SDK được chốt trong [global.json](global.json).

Để tái kiểm từ gốc repo, chạy `npm run build`, `npm run test:lab` (cần .NET SDK), rồi `npm run test:e2e`. Playwright dùng Chromium, cài bằng `npx playwright install chromium`. Trên máy đã có Chrome, có thể đặt biến môi trường `PW_CHANNEL=chrome`. Các test trình duyệt tự mở bản build dưới prefix /kentico-learning/.

## Nghiệm thu tuần 1–2

Sau khi học D01–D06, mở D07 và tải lab M01 để kiểm bốn lệnh quản lý bài. Sau D08–D13, mở D14 và tải lab M02 để sửa hai lỗi về paging và hủy truy vấn. Hai gói ôn có starter và reference solution. D13 và M02 cần truy cập NuGet cho lần restore đầu. M02 dùng cùng domain và dữ liệu mẫu từ M01.

- [Lệnh và transcript M01](samples/m01/README.md)
- [Lệnh và kiểm thử M02](samples/m02/README.md)

## Nghiệm thu tuần 3–4

Từ D15, tải ZIP và chạy MVC Home với ArticleService của M02. D21 nghiệm thu Home, About, Listing, Detail và form sửa tên. D22 dùng SQL viết tay trong CorporateSqlLab. D23–D28 dùng EF Core, auth cookie và role editor trong CorporateMvcLab. Xem [lệnh M03](samples/m03/README.md) và [hướng dẫn SQL Server, migration và CRUD M04](samples/m04/README.md).

Chạy `npm run build` rồi `npm run test:mvc` để kiểm các ZIP M03 qua HTTP. Đặt `P6_SQL_SERVER` trỏ tới SQL Server lab nếu muốn chạy cả bộ kiểm SQL và MVC M04.

## Nghiệm thu tuần 5–6

Bắt đầu D29 bằng cách kiểm version, license, quyền và khả năng mở admin/live site. M05 có Trace để kiểm tree, schema, mapping, retrieval contract và trạng thái publish. M06 có website MVC fixture với hai culture, routing, phân trang, SEO, breadcrumb và related. Các bài preview/cache thử cơ chế ứng dụng trong bộ test và giữ checklist riêng cho instance Kentico. [CMS-01](samples/lab-notes/KX13.md) · [M05](samples/m05/README.md) · [M06](samples/m06/README.md)

Chạy `npm run build` và `npm run test:kentico` để kiểm ZIP D35/D42, build bridge .NET 10 với Kentico 13.0.219 và chạy HTTP trên nhánh fixture. Lần restore đầu cần truy cập NuGet. ZIP chứa project tham chiếu package và source tự viết.

## Nghiệm thu tuần 7–8

D43 bắt đầu với template, editable area, section và widget zone. M07 có năm widget và Contact Form fixture. M08 thêm category, regression test related, phép đo cold/warm và runbook release. [M07](samples/m07/README.md) · [M08](samples/m08/README.md) · [Runbook](samples/m08/RUNBOOK.md)

Chạy `npm run build:release` và `npm run test:builder` để kiểm ZIP D49/D56, build Bridge và thử artifact fixture bằng HTTP. Đối chiếu riêng các ca cần editor, Form Builder, CI, staging và database thật. [Checklist sandbox P8](samples/lab-notes/KX13-P8.md)

## Lưu và khôi phục tiến độ

Trong bài học, bạn có thể đánh dấu hoàn thành, đánh dấu ôn tập và ghi chú. Mở **Bài tập** để tìm bài theo tuần, chủ đề, độ khó và trạng thái. Code và ghi chú ở đây cũng xuất hiện trong bài học. Mở **Quiz** để xem các lần nộp hoặc xem riêng những câu sai. Nhấn `/` để tìm trong nội dung công khai của khóa học.

Từ **Tổng quan → Sao lưu tiến độ**, xuất tệp JSON trước khi đổi trình duyệt hoặc địa chỉ website. Ở thiết bị mới, chọn tệp, xem số mục hiện tại và trong bản sao, rồi xác nhận thay thế. Khi thấy thông báo **Chưa lưu trên thiết bị**, xuất JSON ngay trong phiên đang mở để giữ các thay đổi trong bộ nhớ. Mỗi origin và mỗi hồ sơ trình duyệt có kho tiến độ riêng.

## Biên soạn một ngày đã có trong lịch

1. Xem [curriculum](docs/CURRICULUM.md), [template](docs/LESSON_TEMPLATE.md) và [schema](docs/CONTENT_SCHEMA.md). Trong thư mục tuần, thêm `day-NN.md` dùng số ngày toàn khóa, UTF-8, YAML frontmatter giữa hai dòng `---`. Bỏ mục tương ứng khỏi `plannedTitles` của tuần, giữ nguyên `dayIds`. Tên file không thay thế ID trong frontmatter.
2. Viết các heading với anchor như `## Ví dụ {#examples}`. Tham chiếu cùng bài qua `#examples`, bài khác qua `../week-02/day-10.md#summary` hoặc `#/lesson/d10?section=summary`. Chèn sample, exercise, quiz và compatibility bằng directive đúng ID. Compiler nhận văn bản, danh sách, bảng, link, callout và fenced code.
3. Mỗi record là một tệp JSON. Exercise đặt ở `content/exercises/`, đề ở `content/quizzes/`, câu hỏi ở `content/quizzes/questions/`. Các registry còn lại gồm `projects`, `samples`, `compatibility`, `glossary` và `cheat-sheets`. Glossary/cheat sheet dùng `{id,title,body}`. Các trường của sample nằm trong `sampleSchema`. Path trỏ tới tệp được phép phân phối trong `samples/`; region C# dùng cặp `#region name` và `#endregion`.
4. Đề phát hành có bản JSON tự chứa `{quiz,questions}` ở `content/quizzes/history/<quizId>/r<revision>.json`; questions giữ đúng thứ tự questionIds. Giữ archive đã phát hành khi tăng revision. Chạy content:check trước khi review.
5. Vite sinh `content/manifest.json`, `catalog.json`, `activities.json`, `search.json` dưới cùng thư mục content của dist, payload từng bài ở `content/lessons/<id>.json` và record hoạt động theo nhóm/ID. Manifest giữ trường payload bằng null cho ngày dự kiến. Search chứa văn bản công khai và phiên bản chuẩn hóa tiếng Việt. Test tự tạo corpus trong thư mục tạm, độc lập với nội dung phát hành.

## Bàn giao

Xem [backlog và bằng chứng nghiệm thu](docs/TASKS.md) và [quy ước dành cho agent](docs/AGENTS.md). Kế hoạch và tiêu chí chuyển phase nằm trong [implementation plan](docs/IMPLEMENTATION_PLAN.md).
