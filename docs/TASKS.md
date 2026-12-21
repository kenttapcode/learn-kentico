# Backlog triển khai

Ưu tiên P0 cho đường triển khai chính, P1 cho tiện ích bắt buộc có trước phát hành. Trạng thái gồm TODO, DOING, REVIEW, DONE, BLOCKED. DONE cho PLAN chỉ biểu thị đã soạn tài liệu. Bộ tài liệu sau audit đã được chủ dự án duyệt. Chọn task có mọi dependency DONE. Mọi đường dẫn sản phẩm trong bảng là đích dự kiến tính từ gốc dự án; năm task PLAN ghi tên tệp trong docs.

Mỗi task ngày chính giao cả bài Markdown, sample/starter, 2–4 bài tập, 5–10 câu hỏi và bằng chứng review. Task QA mỗi tuần giao buổi ôn hoặc final, quiz tổng hợp và nghiệm thu milestone. Xem [curriculum](CURRICULUM.md) cho mục tiêu và [chiến lược test](TESTING_STRATEGY.md) cho bằng chứng.

## P1 · Chốt kế hoạch

| ID | Phụ thuộc | Ưu tiên | Trạng thái | Công việc | Tệp/phạm vi | Tiêu chí nghiệm thu |
|---|---|---|---|---|---|---|
| PLAN-01 | - | P0 | DONE | Lập bảng truy vết | PROJECT_REQUIREMENTS.md | Yêu cầu có ID, tài liệu sở hữu, task và điều kiện nghiệm thu. |
| PLAN-02 | PLAN-01 | P0 | DONE | Chốt kiến trúc và nguồn | TECHNICAL_ARCHITECTURE.md | Bốn stack và bốn track có quyết định, nguồn và giới hạn lab. |
| PLAN-03 | PLAN-02 | P0 | DONE | Thiết kế giáo trình và capstone | CURRICULUM.md, CAPSTONE_PROJECT.md | 56 ngày nối vào 8 milestone, đủ feature cuối khóa. |
| PLAN-04 | PLAN-03 | P0 | DONE | Chốt quy ước dữ liệu và tác giả | CONTENT_SCHEMA.md, LESSON_TEMPLATE.md | Có chín schema, ví dụ và quy trình review. |
| PLAN-05 | PLAN-04 | P0 | DONE | Bàn giao đặc tả | UI_UX_DESIGN.md, TESTING_STRATEGY.md, IMPLEMENTATION_PLAN.md, TASKS.md, AGENTS.md | Đủ 11 tài liệu, kiểm tra link và dependency, tách thiết kế khỏi sản phẩm. |
| GATE-01 | PLAN-05 | P0 | DONE | Duyệt tài liệu trước P2 | docs/ | Chủ dự án duyệt phiên bản tài liệu sau khi xem các chỉnh sửa. |

## P2 · Tạo nền tảng và compiler

| ID | Phụ thuộc | Ưu tiên | Trạng thái | Công việc | Tệp/phạm vi | Tiêu chí nghiệm thu |
|---|---|---|---|---|---|---|
| APP-01 | GATE-01 | P0 | DONE | Khởi tạo frontend | package.json, src/, vite.config.ts | Cài sạch bằng lockfile, typecheck và build được app rỗng tại subpath. |
| CONTENT-01 | APP-01 | P0 | DONE | Viết Zod và validator | scripts/content/, tests/content/ | Fixture hợp lệ qua; ID trùng, vòng prerequisite, thiếu answer và version đều bị từ chối. |
| CONTENT-02 | CONTENT-01 | P0 | DONE | Sinh manifest, payload và search index | scripts/content/, content/, tests/content/ | Thêm một bài qua dữ liệu, không sửa router; báo lỗi nếu anchor hoặc sample hỏng. |

### Bằng chứng nghiệm thu P2 · 04/12/2026

- **APP-01.** Node 20.20.0, npm 10.8.2. Cài sạch bằng `npm ci`, typecheck và build thành công. Chrome headless mở trang qua HTTP dưới `/kentico-learning/`, tải JS, CSS, manifest và hiển thị 8 tuần, 56 ngày.
- **CONTENT-01.** Vitest chạy đạt 18 test, gồm fixture hợp lệ và lỗi ID, prerequisite, câu hỏi, version, region, anchor và quiz revision. Chế độ release từ chối corpus thực đang trong giai đoạn lập lịch.
- **CONTENT-02.** Thêm một bài bằng dữ liệu trong fixture và kiểm link chéo. Compiler sinh payload, code tokens, registry và search. Fixture release có 56 bài và 57 quiz. Hai lần build liên tiếp trên dữ liệu dự án cho cùng SHA-256 ở cả 6 tệp output.

Lệnh tái kiểm và bố cục nguồn nằm trong [README](../README.md).

## P3 · Chứng minh giao diện bằng bài LINQ

| ID | Phụ thuộc | Ưu tiên | Trạng thái | Công việc | Tệp/phạm vi | Tiêu chí nghiệm thu |
|---|---|---|---|---|---|---|
| LAB-01 | CONTENT-02 | P0 | DONE | Chuẩn bị SDK và seed cho pilot D09 | samples/, global.json | Pin SDK và chạy console net10.0 với seed gồm ba bài có ID 3 (public), 2 (draft) và 1 (public). Starter D09 có sẵn model, collection và lệnh chạy. Tuần 1–2 tái sử dụng cùng bộ công cụ. |
| PILOT-01 | LAB-01 | P0 | DONE | Biên soạn bài LINQ chuẩn | content/week-02/day-09.md, samples/, content/quizzes/, content/exercises/ | D09 có 2 bài tập trở lên, quiz 5–10 câu, starter/solution và output có test. |
| UI-01 | PILOT-01 | P0 | DONE | Render bài thật | src/pages/, src/components/lesson/ | D09 tải theo ID, có TOC, callout, copy code, hint và solution ẩn độc lập. |
| UI-02 | UI-01 | P0 | DONE | Hoàn thiện shell và Roadmap | src/layouts/, src/styles/, src/pages/roadmap/ | Deep link mở lại được; theme, bàn phím, sidebar, mobile drawer và ngày tự do hoạt động. |

### Bằng chứng nghiệm thu P3 · 04/12/2026

- **LAB-01.** SDK 10.0.401, console net10.0, runner dùng chung cho starter và solution. Seed in Routing, Razor. Sau khi hoàn thành lab, listing có thứ tự ID 1, 3. Gói ZIP chỉ chứa các tệp đã khai báo và chạy được sau khi giải nén.
- **PILOT-01.** D09 đủ chín mục, hai bài tập có tiêu chí, gợi ý và lời giải, sáu câu quiz có phản hồi từng lựa chọn. Test lab dùng lời giải từ chính hai exercise JSON để hoàn thiện starter trong thư mục tạm, sau đó kiểm output và exit code.
- **UI-01 và UI-02.** Typecheck, build, 18 test compiler, một test lab đóng gói, hai kịch bản Playwright trên Chrome dưới prefix /kentico-learning/ đều đạt. Đã thử deep link, clipboard, tải tệp, quiz, thu gọn sidebar, bàn phím/Escape, theme sau reload và viewport 320px.
- **Bàn giao P4.** STATE-01 có thể bắt đầu. Theme hiện lưu ở khóa kentico-learning:theme. Khi triển khai snapshot tiến độ, đọc preference này khi khởi tạo lần đầu. Việc lưu lịch sử quiz, ghi chú và tiến độ thuộc P4.

## P4 · Hoàn thiện phiên học cá nhân

| ID | Phụ thuộc | Ưu tiên | Trạng thái | Công việc | Tệp/phạm vi | Tiêu chí nghiệm thu |
|---|---|---|---|---|---|---|
| STATE-01 | UI-02 | P0 | DONE | Lưu và khôi phục tiến độ | src/services/progress/, tests/progress/ | Reload giữ bài, heading, bookmark, note, trạng thái và preference; storage lỗi có cảnh báo. |
| QUIZ-01 | STATE-01 | P0 | DONE | Chấm quiz và xem lại | src/features/quiz/, tests/quiz/ | Chấm đúng tập đáp án, retry lưu riêng. Xem lại attempt theo bản đề lúc nộp, kể cả sau cập nhật. |
| EX-01 | STATE-01 | P1 | DONE | Mở trung tâm bài tập | src/features/exercises/ | Lọc tuần/chủ đề/độ khó/trạng thái, lưu code và ghi chú, đồng bộ với bài. |
| DASH-01 | EX-01,QUIZ-01 | P0 | DONE | Tổng hợp chỉ số | src/pages/dashboard/, src/services/timer/ | Mẫu số 48/8 riêng, điểm từ lần gần nhất, gợi ý ôn và thời gian không đếm tab ẩn. |
| BACKUP-01 | STATE-01 | P0 | DONE | Backup JSON | src/features/backup/, tests/backup/ | Preview, cancel, import, migration và quota có test; input lỗi không ghi. |
| SEARCH-01 | CONTENT-02,UI-02 | P1 | DONE | Tìm toàn giáo trình | src/features/search/, tests/search/ | Tìm không dấu và định danh API tới đúng mục; bao phủ cả theory, code, exercise và glossary. |
| PILOT-02 | BACKUP-01,DASH-01,SEARCH-01 | P0 | DONE | Đi thử hành trình một ngày | tests/e2e/, content/week-02/ | Mở D09, viết code local, nộp quiz, ghi chú, reload, tiếp tục và phục hồi backup. |

### Bằng chứng nghiệm thu P4 · 04/12/2026

- **STATE-01, EX-01.** Trên D09, ghi note tiếng Việt nhiều dòng, lưu code LINQ, đánh dấu hoàn thành và bookmark. Lọc đồng thời cả bốn trường trong Exercise Center thấy đúng bài đã làm. Reload và Học tiếp từ Dashboard đều khôi phục heading `examples` cùng độ lệch 21 px. Test adapter kiểm việc đọc theme P3, giữ thay đổi đang chờ khi tab khác cập nhật và xuất phiên khi storage bị chặn.
- **QUIZ-01, DASH-01.** Hai lần nộp D09 đạt 5/6 và 6/6. Dashboard hiển thị 100% theo lần gần nhất. Ca hai quiz độc lập đạt 70% với lịch sử A gồm 2/5 rồi 4/5, B đạt 3/5. Đã thử xem lại đề r1 khi đề hiện hành là r2 và khi thiếu archive r1. Fake clock kiểm tab mất focus, idle 5 phút và máy sleep.
- **BACKUP-01, SEARCH-01.** Khôi phục tệp thật sang browser context mới và đối chiếu toàn bộ snapshot. Đã thử hủy, JSON lỗi, course sai, version chưa hỗ trợ, đáp án ngoài bản đề và lỗi quota. Tìm `phan trang` tới mục tổng kết D09, tìm `IPageRetriever` mở thuật ngữ có nguồn Kentico.
- **PILOT-02.** Hành trình tự động trên Chrome mất 7,4 giây, gồm tải ZIP, viết hai hàm LINQ vào starter, chạy `check-ids`, `check-cards` và `listing`, làm quiz, ghi chú, reload, tiếp tục và nhập backup. Thời lượng tự học 120 phút vẫn cần đo với người học mới .NET.
- **Tái kiểm.** `npm run content:check`, `npm test` (27 test), `npm run build`, `npm run test:lab` (1 lab) và `npm run test:e2e` (5 kịch bản với `PW_CHANNEL=chrome`) đều đạt. Bản E2E phục vụ từ `/kentico-learning/`. Task tiếp theo trong backlog là W01-D01.

## P5 · Biên soạn tuần 1–2

| ID | Phụ thuộc | Ưu tiên | Trạng thái | Công việc | Tệp/phạm vi | Tiêu chí nghiệm thu |
|---|---|---|---|---|---|---|
| W01-D01 | PILOT-02 | P0 | DONE | Biên soạn D01 · SDK, runtime, .NET và .NET Framework | content/week-01/day-01.md, content/exercises/, content/quizzes/, samples/m01/ | Chạy lại từ terminal mới, chỉ ra SDK dùng để build và runtime dùng để chạy. Đạt quy ước bài chính. |
| W01-D02 | W01-D01 | P0 | DONE | Biên soạn D02 · Kiểu dữ liệu, nullable và chuyển kiểu | content/week-01/day-02.md, content/exercises/, content/quizzes/, samples/m01/ | ID rỗng và chữ trả thông báo, ID hợp lệ được giữ nguyên. Đạt quy ước bài chính. |
| W01-D03 | W01-D02 | P0 | DONE | Biên soạn D03 · Operator, control flow, method, parameter và exception | content/week-01/day-03.md, content/exercises/, content/quizzes/, samples/m01/ | Nhập lệnh lạ rồi nhập lệnh đúng, chương trình vẫn tiếp tục. Đạt quy ước bài chính. |
| W01-D04 | W01-D03 | P0 | DONE | Biên soạn D04 · Class, constructor, property và access modifier | content/week-01/day-04.md, content/exercises/, content/quizzes/, samples/m01/ | Tiêu đề chỉ chứa khoảng trắng bị từ chối, lần sửa hợp lệ giữ nguyên ID. Đạt quy ước bài chính. |
| W01-D05 | W01-D04 | P0 | DONE | Biên soạn D05 · Interface, abstract class và đa hình | content/week-01/day-05.md, content/exercises/, content/quizzes/, samples/m01/ | Cùng một hàm in nhận được cả hai formatter, không kiểm tra kiểu cụ thể. Đạt quy ước bài chính. |
| W01-D06 | W01-D05 | P0 | DONE | Biên soạn D06 · Array, List, Dictionary và generic | content/week-01/day-06.md, content/exercises/, content/quizzes/, samples/m01/ | Tạo hai bài, cập nhật một bài, tìm ID thiếu, liệt kê đúng hai bản ghi. Đạt quy ước bài chính. |
| W01-QA | W01-D06 | P0 | DONE | Biên soạn D07 · Ôn C# và nghiệm thu CLI | content/week-01/day-07.md, content/projects/, samples/m01/ | Nộp transcript ca biên, đối chiếu M01 và làm quiz tuần. Đối chiếu reference solution cả tuần. |
| W02-D08 | W01-QA | P0 | DONE | Biên soạn D08 · Lambda, delegate và extension method | content/week-02/day-08.md, content/exercises/, content/quizzes/, samples/m02/ | Thay predicate đổi kết quả mà giữ nguyên vòng duyệt. Đạt quy ước bài chính. |
| W02-D09 | W02-D08 | P0 | DONE | Review lại bài pilot trong mạch tuần · LINQ trên collection | content/week-02/day-09.md, content/exercises/, content/quizzes/, samples/m02/ | Đối chiếu ID, thứ tự và số phần tử với seed có cả draft. Đạt quy ước bài chính. |
| W02-D10 | W02-D09 | P0 | DONE | Biên soạn D10 · Deferred execution, IEnumerable và IQueryable | content/week-02/day-10.md, content/exercises/, content/quizzes/, samples/m02/ | Giải thích hai output và vì sao quan sát trên List chưa chứng minh SQL sinh ra. Đạt quy ước bài chính. |
| W02-D11 | W02-D10 | P0 | DONE | Biên soạn D11 · Task, async/await và CancellationToken | content/week-02/day-11.md, content/exercises/, content/quizzes/, samples/m02/ | Lần chạy bình thường có kết quả, lần hủy kết thúc trước thời gian chờ. Đạt quy ước bài chính. |
| W02-D12 | W02-D11 | P0 | DONE | Biên soạn D12 · Dependency Injection và vòng đời service | content/week-02/day-12.md, content/exercises/, content/quizzes/, samples/m02/ | Test cùng scope/khác scope và thay repository bằng fake qua constructor. Đạt quy ước bài chính. |
| W02-D13 | W02-D12 | P0 | DONE | Biên soạn D13 · SOLID, attribute, NuGet, solution và debugging | content/week-02/day-13.md, content/exercises/, content/quizzes/, samples/m02/ | Build solution sạch, chỉ ra nơi sửa lỗi sắp xếp và dependency chịu trách nhiệm. Đạt quy ước bài chính. |
| W02-QA | W02-D13 | P0 | DONE | Biên soạn D14 · Ôn truy vấn và kiến trúc | content/week-02/day-14.md, content/projects/, samples/m02/ | Đạt checklist M02 và giải thích thời điểm query thực thi. Đối chiếu reference solution cả tuần. |

### Bằng chứng nghiệm thu P5 · 04/12/2026

- **W01-D01 đến W01-D06.** SDK 10.0.401, target net10.0. Test mở ZIP trong thư mục tạm, build và đối chiếu kết quả mẫu. Mỗi bài có hai lần kiểm starter và lời giải. Các ca gồm input rỗng và sai kiểu, lệnh lạ rồi lệnh đúng, đổi tên giữ ID, đa hình qua interface và tra cứu bằng Dictionary.
- **W01-QA.** D07 và M01 kiểm cùng phiên CLI với add, edit, find và list. Transcript xác nhận lần tạo trùng và lần sửa thiếu title giữ nguyên dữ liệu. Kết quả cuối có năm bài gồm ba bài seed và hai bài mới. Tiêu đề tiếng Việt đi trọn đường stdin đến stdout.
- **W02-D08 đến W02-D13.** Giữ các ID của D09 để tiến độ học và lịch sử quiz tiếp tục dùng được. Đã đối chiếu kết quả đổi predicate, snapshot trước/sau thay đổi nguồn, hủy task đang đợi, lifetime trong hai scope và build D13 qua solution. CS0618 trong lab D13 tái hiện cảnh báo của mẫu LegacyOrder. Xác nhận NuGet resolve đúng Microsoft.Extensions.DependencyInjection 10.0.12.
- **W02-QA.** M02 kế thừa nguyên Article, ArticleStore và EditorCommands của M01. Hai test MSTest phát hiện lỗi thứ tự khi rank trùng và token bị mất trong starter, rồi đạt khi sửa starter và khi chạy reference. CLI trả hai trang đúng thứ tự, hỗ trợ tìm không phân biệt hoa thường và tiếp tục dùng lệnh edit. Repo của lab duyệt dữ liệu trong bộ nhớ.
- **Tái kiểm.** `npm run content:check`, `npm run build`, 27 test Vitest, 14 kịch bản lab và 5 kịch bản Playwright trên Chrome. Dashboard mở D01, Roadmap hiển thị 14 bài có nội dung và tải được ZIP D14. Mốc 120 phút mỗi bài chính là dự toán theo cấu trúc giáo trình. Chưa đo thời lượng với người mới .NET. Task kế tiếp là W03-D15.

## P6 · Biên soạn tuần 3–4

| ID | Phụ thuộc | Ưu tiên | Trạng thái | Công việc | Tệp/phạm vi | Tiêu chí nghiệm thu |
|---|---|---|---|---|---|---|
| SQL-01 | W02-QA | P0 | DONE | Chuẩn bị SQL lab | samples/m04/, samples/data/ | Có thể kết nối SQL Server lab và tạo hai database lab trống. D22 tạo schema bằng SQL. D23 kiểm migration trên database còn lại. |
| W03-D15 | W02-QA | P0 | DONE | Biên soạn D15 · MVC và HTTP request lifecycle | content/week-03/day-15.md, content/exercises/, content/quizzes/, samples/m03/ | Theo breakpoint một request và đánh dấu thời điểm Razor render trên server. Đạt quy ước bài chính. |
| W03-D16 | W03-D15 | P0 | DONE | Biên soạn D16 · Controller, action và IActionResult | content/week-03/day-16.md, content/exercises/, content/quizzes/, samples/m03/ | Trang có dữ liệu trả 200, ID thiếu trả 404. Đạt quy ước bài chính. |
| W03-D17 | W03-D16 | P0 | DONE | Biên soạn D17 · Routing, attribute và route parameters | content/week-03/day-17.md, content/exercises/, content/quizzes/, samples/m03/ | Mở detail từ URL trực tiếp và xác định hành vi khi ID không phải số. Đạt quy ước bài chính. |
| W03-D18 | W03-D17 | P0 | DONE | Biên soạn D18 · Model, ViewModel, DTO và model binding | content/week-03/day-18.md, content/exercises/, content/quizzes/, samples/m03/ | Thay query string làm đổi filter, view không phụ thuộc repository. Đạt quy ước bài chính. |
| W03-D19 | W03-D18 | P0 | DONE | Biên soạn D19 · Razor, layout và partial view | content/week-03/day-19.md, content/exercises/, content/quizzes/, samples/m03/ | Home và About dùng chung layout, listing rỗng vẫn có heading. Đạt quy ước bài chính. |
| W03-D20 | W03-D19 | P0 | DONE | Biên soạn D20 · GET, POST, validation và redirect | content/week-03/day-20.md, content/exercises/, content/quizzes/, samples/m03/ | Input sai giữ giá trị và báo lỗi, input đúng chuyển trang rồi refresh không ghi thêm. Đạt quy ước bài chính. |
| W03-QA | W03-D20 | P0 | DONE | Biên soạn D21 · Ôn luồng MVC | content/week-03/day-21.md, content/projects/, samples/m03/ | Báo cáo 200/404/validation, quiz tuần và checklist M03. Đối chiếu reference solution cả tuần. |
| W04-D22 | W03-QA,SQL-01 | P0 | DONE | Biên soạn D22 · SQL Server, SSMS, JOIN và GROUP BY | content/week-04/day-22.md, content/exercises/, content/quizzes/, samples/m04/ | Đối chiếu tổng với seed và giải thích vì sao LEFT JOIN giữ nhóm rỗng. Đạt quy ước bài chính. |
| W04-D23 | W04-D22 | P0 | DONE | Biên soạn D23 · EF Core, connection và CRUD | content/week-04/day-23.md, content/exercises/, content/quizzes/, samples/m04/ | Dữ liệu còn sau khởi động lại, xóa bài mục tiêu không ảnh hưởng bài khác. Đạt quy ước bài chính. |
| W04-D24 | W04-D23 | P0 | DONE | Biên soạn D24 · Razor nâng cao, View Component và Tag Helper | content/week-04/day-24.md, content/exercises/, content/quizzes/, samples/m04/ | Trang render đúng link và category, view không gọi database. Đạt quy ước bài chính. |
| W04-D25 | W04-D24 | P0 | DONE | Biên soạn D25 · Configuration, middleware, filters và logging | content/week-04/day-25.md, content/exercises/, content/quizzes/, samples/m04/ | Timeline có thứ tự giải thích được, log không chứa chuỗi kết nối. Đạt quy ước bài chính. |
| W04-D26 | W04-D25 | P0 | DONE | Biên soạn D26 · Authentication, authorization, cookie và session | content/week-04/day-26.md, content/exercises/, content/quizzes/, samples/m04/ | Khách được yêu cầu đăng nhập, người thiếu quyền bị từ chối, editor sửa được. Đạt quy ước bài chính. |
| W04-D27 | W04-D26 | P0 | DONE | Biên soạn D27 · Unit test, validation, security và xử lý lỗi | content/week-04/day-27.md, content/exercises/, content/quizzes/, samples/m04/ | Test hợp lệ chạy xanh, form sai không ghi, client không thấy stack trace. Đạt quy ước bài chính. |
| W04-QA | W04-D27 | P0 | DONE | Biên soạn D28 · Ôn database và MVC | content/week-04/day-28.md, content/projects/, samples/m04/ | Người khác lặp lại CRUD, quiz và M04 có bằng chứng. Đối chiếu reference solution cả tuần. |

### Bằng chứng nghiệm thu P6 · 04/12/2026

- **W03-D15.** Home tham chiếu project Services của M02 và gọi `ArticleService.PageAsync("", 1, 2, token)`. Kestrel trả HTTP 200 và HTML chứa Razor trước Routing. Theo cùng TraceId, log lần lượt ghi request, HomeController.Index, Razor và response. Bài có vị trí đặt breakpoint để người học lặp lại trace trong IDE.
- **W03-D16 đến W03-QA.** Kiểm trên ZIP D21 đã giải nén. Home, About, Listing và Detail ID 1 trả 200. Route không phải số, draft và ID thiếu trả 404. Query sai trả 400, listing rỗng giữ heading, form sai giữ input và dữ liệu, form đúng 302 về GET.
- **SQL-01 và W04-D22–D23.** LocalDB 17.0.4025.3 trong instance riêng chạy hai database lab. `sqlcmd` xác nhận Web 2, CMS 0 và News 0 trong CorporateSqlLab. EF Core 10.0.12 đã tạo bảng, seed và ghi InitialLab trong lịch sử migration CorporateMvcLab. ArticleService tiếp tục lọc và phân trang trong bộ nhớ sau khi adapter đọc SQL. Lệnh `--show-query` minh họa riêng cách provider dịch query.
- **W04-D24 đến W04-QA.** ZIP D28 xác nhận component category, trace request/action, role guest/reader/editor, form có và thiếu token, dữ liệu giữ sau restart và xóa đúng draft thử. Hai MSTest đạt. Sau test, CorporateMvcLab còn đúng ba bài seed. Với database lỗi trong Production, HTTP 500 hiển thị thông báo chung.
- **Tái kiểm.** `npm run content:check`, `npm run build`, 27 test Vitest, 14 kịch bản lab cũ, 3 kịch bản HTTP/SQL và 5 kịch bản Playwright. Đã kiểm thời lượng theo cấu trúc bài. Chưa đo với người mới .NET. P7 bắt đầu từ CMS-01.

## P7 · Biên soạn tuần 5–6

| ID | Phụ thuộc | Ưu tiên | Trạng thái | Công việc | Tệp/phạm vi | Tiêu chí nghiệm thu |
|---|---|---|---|---|---|---|
| CMS-01 | W04-QA | P0 | DONE | Xác định điều kiện CMS | samples/lab-notes/, content/compatibility/ | Ghi đúng package, hotfix, quyền và hai nhánh lab; không suy diễn license. |
| W05-D29 | CMS-01 | P0 | DONE | Biên soạn D29 · Cài đặt Xperience 13 và đọc Dancing Goat | content/week-05/day-29.md, content/exercises/, content/quizzes/, samples/m05/ | Chỉ ra trách nhiệm từng ứng dụng, ghi rõ nếu chưa chạy instance. Đạt quy ước bài chính. |
| W05-D30 | W05-D29 | P0 | DONE | Biên soạn D30 · Sites, Pages và content tree | content/week-05/day-30.md, content/exercises/, content/quizzes/, samples/m05/ | Liệt kê đúng parent, thứ tự menu và site cho từng trang. Đạt quy ước bài chính. |
| W05-D31 | W05-D30 | P0 | DONE | Biên soạn D31 · Page Types, fields và form controls | content/week-05/day-31.md, content/exercises/, content/quizzes/, samples/m05/ | Tạo hai bài cùng category, diễn giải trường bắt buộc và trường tùy chọn. Đạt quy ước bài chính. |
| W05-D32 | W05-D31 | P0 | DONE | Biên soạn D32 · Content modeling và generated classes | content/week-05/day-32.md, content/exercises/, content/quizzes/, samples/m05/ | Đổi title trong fixture làm đổi đúng field trên ViewModel, không sửa code sinh. Đạt quy ước bài chính. |
| W05-D33 | W05-D32 | P0 | DONE | Biên soạn D33 · TreeNode, DocumentQuery và IPageRetriever | content/week-05/day-33.md, content/exercises/, content/quizzes/, samples/m05/ | Contract test adapter/fake tách biệt; ghi nguồn và bằng chứng riêng cho truy vấn CMS. Đạt quy ước bài chính. |
| W05-D34 | W05-D33 | P0 | DONE | Biên soạn D34 · Media, attachment, workflow và publishing | content/week-05/day-34.md, content/exercises/, content/quizzes/, samples/m05/ | View có fallback, checklist ghi rõ bản editor và bản public nhìn thấy. Đạt quy ước bài chính. |
| W05-QA | W05-D34 | P0 | DONE | Biên soạn D35 · Ôn mô hình CMS | content/week-05/day-35.md, content/projects/, samples/m05/ | M05 ghi kết quả test domain và trạng thái chạy CMS riêng. Đối chiếu reference solution cả tuần. |
| W06-D36 | W05-QA | P0 | DONE | Biên soạn D36 · Content tree-based routing và custom route | content/week-06/day-36.md, content/exercises/, content/quizzes/, samples/m06/ | Trang tồn tại mở đúng culture, URL không có trang trả 404. Đạt quy ước bài chính. |
| W06-D37 | W06-D36 | P0 | DONE | Biên soạn D37 · Tối ưu truy xuất và repository | content/week-06/day-37.md, content/exercises/, content/quizzes/, samples/m06/ | So kết quả với seed, ghi phép đo hoặc đánh dấu chưa đo trên CMS. Đạt quy ước bài chính. |
| W06-D38 | W06-D37 | P0 | DONE | Biên soạn D38 · Mapping, service, controller và Razor | content/week-06/day-38.md, content/exercises/, content/quizzes/, samples/m06/ | Bài thiếu SEO title dùng title, bài thiếu dữ liệu có trạng thái xác định. Đạt quy ước bài chính. |
| W06-D39 | W06-D38 | P0 | DONE | Biên soạn D39 · Navigation, breadcrumb và page URL | content/week-06/day-39.md, content/exercises/, content/quizzes/, samples/m06/ | Trang lồng có đúng chuỗi cha, không hiển thị node bị ẩn trong menu. Đạt quy ước bài chính. |
| W06-D40 | W06-D39 | P0 | DONE | Biên soạn D40 · Search, filtering, pagination và related articles | content/week-06/day-40.md, content/exercises/, content/quizzes/, samples/m06/ | Hai trang không trùng ID, bộ lọc rỗng có thông báo, related không chứa chính nó. Đạt quy ước bài chính. |
| W06-D41 | W06-D40 | P0 | DONE | Biên soạn D41 · Preview, caching, dependency và localization | content/week-06/day-41.md, content/exercises/, content/quizzes/, samples/m06/ | Khách không thấy draft, hai culture không lẫn, cập nhật xuất hiện sau invalidation. Đạt quy ước bài chính. |
| W06-QA | W06-D41 | P0 | DONE | Biên soạn D42 · Ôn feature nội dung động | content/week-06/day-42.md, content/projects/, samples/m06/ | M06 có kết quả public/editor, nêu rõ ca cần sandbox. Đối chiếu reference solution cả tuần. |

### Bằng chứng nghiệm thu P7 · 04/12/2026

- **CMS-01.** Đã xác minh CMSApp target .NET Framework 4.8, DLL admin/live site mang ProductVersion 13.0.197, DancingGoatCore target net8.0 và package WebApp 13.0.197. Admin local đã thử trả HTTP 500. Chưa xác minh license, phiên editor và quyền publish của sandbox. Các SQL Server 17.x tìm được chưa nằm trong bảng hỗ trợ Xperience 13. Baseline .NET 10 bắt đầu ở 13.0.197. Bridge đã build trên net10.0 với WebApp 13.0.219. [Điều kiện lab và ma trận ca CMS](../samples/lab-notes/KX13.md)
- **W05-D29 đến W05-QA.** D35 ZIP chạy tree, model, map, retrieve và media. Contract dùng ArticleService M02, cho ID 7,1 đúng thứ tự. Mapper đổi title và SEO fallback theo dữ liệu. Public fixture giữ Razor, editor fixture thấy Razor · bản nháp. Kiểm riêng bridge API dùng package chính thức.
- **W06-D36 đến W06-QA.** D42 ZIP qua 5 MSTest và kịch bản HTTP hai culture. Category web trả 7,1 rồi 3, giữ filter. Breadcrumb ID 10,11,1, menu bỏ trang ẩn, related loại ID hiện tại, SEO và ảnh có fallback. URL thiếu, culture ngoài phạm vi và URL draft gửi từ route công khai trả 404. Fixture test xác nhận preview bypass cache, public thấy cập nhật sau invalidation đúng culture và dữ liệu en-US giữ riêng.
- **Phạm vi kiểm chứng.** Cài đặt và quyền, tạo/generate type, routing CMS, SQL/query count CMS, workflow/publish, preview, cache dependency và staging vẫn có trạng thái not-run trên instance theo từng mã KX-P7. Chưa đo thời lượng 120 phút với người mới .NET.
- **Tái kiểm.** `npm run content:check`, `npm run build`, 27 test Vitest, 2 kịch bản ZIP/HTTP P7, 3 kịch bản MVC/SQL hồi quy và 5 kịch bản Playwright đều đạt.

## P8 · Biên soạn tuần 7–8

| ID | Phụ thuộc | Ưu tiên | Trạng thái | Công việc | Tệp/phạm vi | Tiêu chí nghiệm thu |
|---|---|---|---|---|---|---|
| OPS-01 | W06-QA | P0 | DONE | Soạn runbook deploy | samples/m08/, content/projects/ | Có artifact, CIRepository, staging, backup/rollback và checklist hai instance. |
| W07-D43 | W06-QA | P0 | DONE | Biên soạn D43 · Page Builder, editable area và widget zone | content/week-07/day-43.md, content/exercises/, content/quizzes/, samples/m07/ | Editor xác định được vùng có thể sửa; thiếu instance dùng sơ đồ có chú thích. Đạt quy ước bài chính. |
| W07-D44 | W07-D43 | P0 | DONE | Biên soạn D44 · Custom widget qua Hero Banner | content/week-07/day-44.md, content/exercises/, content/quizzes/, samples/m07/ | Hai instance Hero giữ nội dung riêng và render được khi thiếu ảnh tùy chọn. Đạt quy ước bài chính. |
| W07-D45 | W07-D44 | P0 | DONE | Biên soạn D45 · Widget properties, dialog và selectors | content/week-07/day-45.md, content/exercises/, content/quizzes/, samples/m07/ | FAQ hiển thị đúng thứ tự, CTA thiếu đích không tạo link hỏng. Đạt quy ước bài chính. |
| W07-D46 | W07-D45 | P0 | DONE | Biên soạn D46 · Custom sections và bố cục | content/week-07/day-46.md, content/exercises/, content/quizzes/, samples/m07/ | Editor chuyển vị trí được trên lab, ảnh có alt và thứ tự đọc hợp lý. Đạt quy ước bài chính. |
| W07-D47 | W07-D46 | P0 | DONE | Biên soạn D47 · Page Templates và Article Listing Widget | content/week-07/day-47.md, content/exercises/, content/quizzes/, samples/m07/ | Trang chọn được template, giới hạn số bài có tác dụng và không hiển thị draft. Đạt quy ước bài chính. |
| W07-D48 | W07-D47 | P0 | DONE | Biên soạn D48 · Form Builder và custom form component | content/week-07/day-48.md, content/exercises/, content/quizzes/, samples/m07/ | Form sai báo lỗi, form đúng lưu một submission trong lab, dùng dữ liệu giả. Đạt quy ước bài chính. |
| W07-QA | W07-D48 | P0 | DONE | Biên soạn D49 · Ôn Page Builder | content/week-07/day-49.md, content/projects/, samples/m07/ | Đối chiếu M07 theo vai editor/visitor, ghi ca chưa thực hiện. Đối chiếu reference solution cả tuần. |
| W08-D50 | W07-QA | P0 | DONE | Biên soạn D50 · Đọc source và kiến trúc dự án | content/week-08/day-50.md, content/exercises/, content/quizzes/, samples/m08/ | Một người đọc lần theo được trace từ file/điểm vào nêu trong báo cáo. Đạt quy ước bài chính. |
| W08-D51 | W08-D50 | P0 | DONE | Biên soạn D51 · Triển khai feature thực tế | content/week-08/day-51.md, content/exercises/, content/quizzes/, samples/m08/ | Đổi category làm đổi listing, giữ trống trả danh sách mặc định. Đạt quy ước bài chính. |
| W08-D52 | W08-D51 | P0 | DONE | Biên soạn D52 · Sửa lỗi và refactor | content/week-08/day-52.md, content/exercises/, content/quizzes/, samples/m08/ | Test bắt được lỗi trước sửa và chạy xanh sau sửa, API của view không đổi. Đạt quy ước bài chính. |
| W08-D53 | W08-D52 | P0 | DONE | Biên soạn D53 · Đo performance và cache | content/week-08/day-53.md, content/exercises/, content/quizzes/, samples/m08/ | So trước/sau trên cùng seed, giữ đúng culture và published state. Đạt quy ước bài chính. |
| W08-D54 | W08-D53,OPS-01 | P0 | DONE | Biên soạn D54 · Kentico CI, staging và deployment | content/week-08/day-54.md, content/exercises/, content/quizzes/, samples/m08/ | Runbook nêu nguồn/đích, cùng phiên bản, dữ liệu cần giữ và smoke tests. Đạt quy ước bài chính. |
| W08-D55 | W08-D54 | P0 | DONE | Biên soạn D55 · Unit test, code review và bàn giao | content/week-08/day-55.md, content/exercises/, content/quizzes/, samples/m08/ | Từ checkout sạch có thể lặp test. Quiz bài D55 và quiz tuần 8 có ID độc lập, cùng hoàn thành trong 15 phút. Đạt quy ước bài chính. |
| W08-QA | W08-D55 | P0 | DONE | Biên soạn D56 · Final assessment | content/week-08/day-56.md, content/projects/, samples/m08/ | Nộp patch, test, giải thích và runbook; ghi riêng kỹ năng CMS cần thực hành tiếp. Đối chiếu reference solution cả tuần. |

### Bằng chứng nghiệm thu P8 · 04/12/2026

- **W07-D43 đến W07-QA.** ZIP D49 build BuilderBridge trên .NET 10 với Kentico WebApp 13.0.219. Fixture HTTP xác nhận template, area, section, zones và đủ năm widget. Hai Hero có title riêng, ảnh thiếu có nhánh phù hợp, FAQ giữ thứ tự, CTA thiếu đích không sinh anchor, Image and Text có ALT và Article Listing hiển thị ID 7,1. Chrome kiểm hai cột ở 1200 px, xếp dọc ở 320 px theo thứ tự DOM và không tràn ngang.
- **W07-D48.** POST sai hiển thị lỗi và không tạo receipt. POST thiếu token trả 400. POST hợp lệ tạo receipt 1 rồi redirect về GET. Reload vẫn ở receipt 1 và receipt 2 trả 404. Lưu trong RAM của fixture.
- **W08-D50 đến W08-D53.** D56 ZIP cho thấy category trống giữ 7,1, cms vi-VN trả 8, cms en-US rỗng. Tái hiện lỗi lọt bài hiện tại vào related, thấy test đỏ đúng tên rồi xanh sau khôi phục predicate. Cùng seed, culture và ID 7,1, số lượt gọi nguồn cold/warm là 2/1 ở M07 và 1/0 ở M08. Số liệu đếm nguồn fixture.
- **OPS-01, W08-D54 và W08-QA.** Runbook tách deploy code, CIRepository và content staging. Đã publish artifact M08, smoke cả hai culture và asset qua HTTP loopback. Đã dừng candidate, mở artifact baseline M07 và kiểm danh sách mặc định. D56 có brief, rubric 100 điểm, patch/test và kế hoạch release. Các ca admin/editor, lưu Form Builder, deploy code CMS, CI/staging, backup/restore và đo SQL thật có trạng thái not-run trong [checklist P8](../samples/lab-notes/KX13-P8.md).
- **W08-D55 và tái kiểm.** Playwright nộp quiz bài D55 và quiz ôn tuần 8 theo hai ID, rồi kiểm final D56 riêng. `npm run content:check -- --release`, `npm run build:release`, 27 test Vitest, 2 kịch bản Builder/Release, 3 kịch bản MVC/SQL, 2 kịch bản Kentico fixture và 6 Playwright đều đạt. Thời lượng dự kiến vẫn cần kiểm với người học.

## P9 · Hoàn chỉnh tài sản dùng chung

| ID | Phụ thuộc | Ưu tiên | Trạng thái | Công việc | Tệp/phạm vi | Tiêu chí nghiệm thu |
|---|---|---|---|---|---|---|
| KB-01 | W08-QA | P1 | DONE | Biên soạn Knowledge Base | content/glossary/, content/cheat-sheets/, content/common-errors/, content/version-guides/ | Tra được năm cheat sheet kỹ thuật, glossary, common errors và bảng version. |
| PROJ-01 | W08-QA | P0 | DONE | Nối tám milestone | src/pages/projects/, content/projects/, samples/ | Mở được starter, hướng dẫn, lời giải và checklist từng milestone; trạng thái checklist còn sau reload. |
| KB-02 | KB-01,SEARCH-01 | P1 | DONE | Nối Knowledge Base và search | src/pages/knowledge/, tests/search/ | Từ kết quả glossary quay lại bài ở đúng heading; mọi trang KB đọc được độc lập. |

### Bằng chứng nghiệm thu P9 · 05/12/2026

- **Kiểm lại P8.** `npm run test:builder` đạt hai ca trên .NET SDK 10.0.401. D49 build BuilderBridge với WebApp 13.0.219 và kiểm widget/form qua HTTP fixture. D56 lặp test đỏ/xanh cho related, đo lượt đọc nguồn và smoke artifact local. Các ca Kentico, staging và rollback CMS giữ trạng thái `not-run` theo checklist sandbox. [Ma trận P8](../samples/lab-notes/KX13-P8.md)
- **KB-01.** Kho kiến thức có 8 thuật ngữ, 5 cheat sheet, 4 lỗi thường gặp và một hướng dẫn tương thích bốn track dùng dữ liệu hiện có. Năm cheat sheet dùng snippet từ các bài học. Test xác nhận code LINQ trên trang tra cứu khớp code ở D09.
- **PROJ-01.** Chrome mở lần lượt M01–M08, tải đủ tám ZIP và đối chiếu thư mục lời giải. Checklist M01 còn sau reload và sau khi quay lại từ M08. Compiler kiểm bài sở hữu, đường dẫn starter, lời giải và tệp tham chiếu theo allowlist gói đánh giá.
- **KB-02.** Mở độc lập cả 18 URL tra cứu dưới `/kentico-learning/`. Tìm `IPageRetriever` rồi mở D33 đúng heading `examples` và đúng focus. Đã kiểm giao diện hẹp 320 px, chiều rộng 768 px và theme tối. Fixture compiler báo lỗi đúng tệp và ID khi heading đích không tồn tại.
- **Tái kiểm.** Node 22.23.2, npm 10.9.8, contentVersion 0.6.0. `npm run content:check -- --release`, `npm test` (28 test), `npm run build:release` và `npm run test:e2e` (8 kịch bản Chrome) đều đạt. `npm audit` ghi ba cảnh báo trong nhóm dependency phát triển, gồm `vitest`, `tinypool` và `@vitest/mocker`. `npm audit --omit=dev` trả về 0 cảnh báo.
- **Task tiếp.** QA-01 và QA-02 đã đủ dependency để bắt đầu. Các thao tác instance và phép đo thời lượng với người mới .NET vẫn cần môi trường tương ứng.

## P10 · Kiểm thử và bàn giao phát hành

| ID | Phụ thuộc | Ưu tiên | Trạng thái | Công việc | Tệp/phạm vi | Tiêu chí nghiệm thu |
|---|---|---|---|---|---|---|
| QA-01 | PROJ-01,KB-02 | P0 | DONE | Chạy hồi quy sản phẩm | tests/e2e/, tests/a11y/ | Ma trận desktop/mobile, keyboard, hai theme và import/export có kết quả. |
| QA-02 | PROJ-01,KB-02 | P0 | DONE | Audit trọn giáo trình | tests/content/, samples/, content/ | 48 bài chính, 7 review và final, source/giới hạn runtime được đối chiếu. |
| REL-01 | QA-01,QA-02 | P0 | DONE | Kiểm tra gói static | README.md, .github/workflows/ | Build sạch, chỉ upload dist, smoke test root/subpath và ghi hướng dẫn chuyển thiết bị. |

### Bằng chứng QA-01 · 05/12/2026

- Playwright Chromium kiểm 13 kịch bản dưới prefix. Axe kiểm 9 màn hình trên desktop 1440 px theme sáng và mobile 320 px theme tối. Đã sửa nhãn logo, khả năng focus khối code cuộn và thứ tự focus khi đóng menu. Tái kiểm 18 lượt quét WCAG không còn vi phạm được axe báo.
- Ở chiều rộng 640 px, bàn phím mở và đóng menu, dùng skip link, mở gợi ý, chuyển focus đến câu quiz chưa trả lời và xuất backup. Đã thử copy khi clipboard bị từ chối và khôi phục JSON trên browser context mới. Ở zoom thực 200% trong Chromium, D09 không tràn ngang và heading nhận focus bên dưới header, kể cả khi chọn lại cùng mục. Lượt nghe bằng screen reader vẫn `not-run`.

### Bằng chứng QA-02 · 05/12/2026

- Compiler release và các test corpus kiểm đủ 48 bài × 120 phút, 7 buổi ôn × 90 phút, một final × 120 phút, tám milestone, 57 quiz và bản đề đã lưu. Kiểm riêng quiz bài và quiz tuần ở D55. 61 URL nguồn duy nhất từ bài, sample, tài liệu tương thích và Knowledge Base đều trả HTTP 200.
- SDK .NET 10.0.401 chạy 14 ca tuần 1–2, 3 ca MVC/SQL, 2 ca Kentico fixture và 2 ca Builder/Release. D28 chạy trên SQL Server 2022 Developer tạm và kiểm số lượng seed, migration, quyền guest/reader/editor, validation, dữ liệu sau khi khởi động lại và xóa đúng draft. M05/M07 build package WebApp 13.0.219.
- Các thao tác editor, Kentico CI, staging, rollback CMS và đo SQL của Kentico vẫn `not-run`. Điều kiện mở lại gồm instance được cấp quyền, đúng hotfix và môi trường lab riêng. Thời lượng thực tế còn cần một lượt học thử với người mới .NET. [Ma trận P7](../samples/lab-notes/KX13.md) · [Ma trận P8](../samples/lab-notes/KX13-P8.md)

### Bằng chứng REL-01 · 05/12/2026

- Node 22.23.2, npm 10.9.8. Cài sạch, kiểm corpus và 29 test Vitest, rồi build `dist/`. Nâng Vitest lên 5.1.2 để xử lý cảnh báo đã gặp ở P9. `npm audit` trả 0 cảnh báo.
- `npm run release:check` duyệt 693 tệp, gồm 56 ZIP với 2.213 mục. JSON và ZIP khớp dữ liệu từ compiler. Bộ kiểm chặn tệp thêm ngoài phạm vi và kiểm định dạng khóa/credential phổ biến. Ca Playwright tại root và `/kentico-learning/` mở được deep link D09 sau reload, tải dữ liệu tìm kiếm và ZIP, không ghi nhận yêu cầu ra ngoài origin.
- Workflow **Release checks** đã qua actionlint 1.7.12. Cả hai job trên GitHub Actions đều đạt với commit `2eaed02`. Job web upload một artifact `kentico-learning-dist`. Job lab tải artifact đó, đạt 20 ca và bỏ qua D28 vì runner chưa có `P6_SQL_SERVER`. D28 đã đạt trên SQL Server 2022 Developer local theo bằng chứng QA-02. [Lượt chạy GitHub Actions](https://github.com/kenttapcode/learn-kentico/actions/runs/47490805899)
- Tải artifact từ GitHub, đối chiếu SHA-256 do GitHub ghi và xác nhận cả 693 tệp khớp từng byte với bản local. Bản tải về qua smoke test ở root và `/kentico-learning/`. [Artifact](https://github.com/kenttapcode/learn-kentico/actions/runs/47490805899/artifacts/15920417589) · [Hướng dẫn phát hành và chuyển thiết bị](../README.md#kiểm-gói-phát-hành-tĩnh)

## Sau P10 · Học C# từ nền tảng JS/TS

- LEARN-01 · DONE · Bốn buổi nhập môn và tiến độ riêng.
- LEARN-02 · DONE · Bài học, starter, lời giải và nghiệm thu tám tuần.

Giáo trình 0.7.0 giữ D01–D56, bổ sung cs01–cs04 và cập nhật 96 bài tập. Đề D02 và D03 có revision 2, bản r1 còn trong history. Đã kiểm content:check -- --release, build:release và release:check (60 ZIP); 29 test đơn vị, 15 kịch bản trình duyệt, 18 ca C#/CLI, 8 ca MVC/SQL, 2 ca Kentico fixture và 2 ca Builder/Release. D28 chạy riêng với SQL Server 2022 Developer tạm. D18 và D20 đã build project thực hành và gửi request sau khi áp dụng phần đáp án tương ứng.

## Sau LEARN-02 · Thực hành và đọc ví dụ

- LEARN-03 · DONE · R05, R08, R11, R16. Từ 60 lab của 0.7.0, sửa compiler, giao diện, giáo trình và tài liệu để tải một lần, mở đúng thư mục, lần theo ví dụ rồi tự kiểm. D02 phải giải thích được ba đầu vào “abc”, “0”, “007” và trường hợp thiếu ngày. Kiểm bằng build và đối chiếu gói phát hành, Vitest, .NET và Playwright.

Còn cần đo thời lượng nhập môn và D01–D03 với học viên mới C#. Các bước CMS cần instance và quyền editor tiếp tục theo trạng thái trong ma trận P7/P8. Quy trình học thử ở TESTING_STRATEGY.md.

### Kiểm tra LEARN-03 · 21/12/2026

- Giáo trình 0.8.0 có một ZIP chung, mục lục và 60 thư mục độc lập. Đã đối chiếu 52 ví dụ với file trong gói và xác nhận bản tải từ Vite khớp bản phát hành local. Giữ nguyên ID bài, mục và bài tập. D02 có quiz r3, giữ r1 và r2 cho lịch sử. Không đổi ID glossary và các mốc M01–M08.
- Node 22.22.2, npm 10.9.7, .NET SDK 10.0.401. Đạt `npm run typecheck`, `npm run content:check -- --release`, 29 kiểm thử Vitest, `npm run build:release` và `npm run release:check` (654 file, một ZIP, 2.297 mục).
- 16 kiểm thử Playwright dưới prefix và một ca tại root đạt. Đã kiểm màn hình rộng 320 px, chuyển bài, vị trí đọc, tải ZIP và thư mục lời giải của tám mốc. Thử riêng D02 được 5/5 và xem lại đủ năm câu.
- Chạy năm bộ `tests/lab/*.check.mjs`, 29 ca đạt. Kiểm lại riêng D02 sau khi đổi tên lệnh ví dụ thành `show-date`. Ca D28 cần `P6_SQL_SERVER` nên bỏ qua. Dùng thư mục tạm trên ổ D khi ổ C hết chỗ. Chưa kiểm trên CMS thật hoặc đo thời lượng với người mới học.

## Rà soát sau LEARN-03

- LEARN-04 · DONE · R01, R05, R16. Đọc lại nhập môn, các bài còn lại và tám buổi đánh giá theo mạch kiến thức. Đối chiếu ví dụ, bài tập, quiz và mã trong bộ thực hành. Sửa nội dung thiếu bước, từ khó và chỗ chưa khớp. Kiểm bằng compiler, Vitest, Playwright và các lab liên quan.

### Kiểm tra LEARN-04 · 21/12/2026

- Giáo trình 0.8.1. Rà bốn bài nhập môn và 55 ngày còn lại sau D02, gồm bảy buổi ôn và đánh giá cuối khóa. Viết lại mục tiêu, giải thích theo ví dụ, chỉ rõ tệp, lệnh, đầu vào và cách tự đối chiếu. Giữ nguyên ID, lịch sử quiz, mốc và cấu trúc một ZIP.
- D07 dùng `store.All` có sẵn. D09 giải thích cách thay thân hàm. D21 chỉ rõ khi nào dùng `d20/m03/practice` và khi nào dùng `d21/m03/solution`. D31 đủ ba bài web. D32 có kiểm thử chạy từng lời giải trong `Program.cs` để bắt lỗi trùng tên biến. D37 trỏ đúng `KenticoContentExamples.cs`. D56 có ca bổ sung cả trang lẫn bài 9.
- Node 22.22.2, npm 10.9.7, .NET SDK 10.0.401. Đạt `npm run content:check -- --release`, `npm run build:release` gồm kiểm kiểu và 29 kiểm thử Vitest. Đạt 16 kiểm thử Playwright và `npm run release:check` với 654 tệp, một ZIP gồm 2.297 mục. Gói tải qua máy chủ cục bộ khớp bản dựng. Từ gói lab chạy năm bộ kiểm tra .NET cùng ca bổ sung D32, tổng 30 đạt. Riêng D28 cần `P6_SQL_SERVER` nên bỏ qua. Đặt thư mục tạm trên ổ D do ổ C sắp đầy.
- Tự thử lời giải và thao tác trong bản sao giải nén của D30, D32, D34, D35, D54 và D56. D54 hai gói đều trả 200 và mã 8, tiêu đề đổi rồi trở về bản gốc. D56 chạy riêng `RelatedForSeven` cho mã 9, 1. Kiểm tra 60 trang ở 320 px khi mở gợi ý và lời giải của 100 bài tập, không còn tràn ngang.
- Còn cần người học mới thử sức trong thời lượng dự kiến và môi trường riêng để kiểm trực tiếp SQL Server, quyền biên tập, xuất bản và xem trước trên Xperience. Chưa triển khai lên máy chủ.
