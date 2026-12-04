# Hướng dẫn cho agent thực hiện dự án

Đọc tài liệu này khi nhận một task sản phẩm hoặc biên soạn. Đây là hướng dẫn bàn giao ở thư mục docs. Khi khởi tạo repository tại APP-01, README phải dẫn người triển khai tới đây. P1 không thêm tệp hướng dẫn thứ hai ở gốc.

## Bắt đầu một task

1. Mở [backlog](TASKS.md), chọn một ID mà dependency đã DONE. GATE-01 là điểm duyệt giữa bàn giao kế hoạch và triển khai. Sau duyệt bắt đầu APP-01. Tình trạng license chưa rõ không chặn công việc frontend và tuần 1–4.
2. Đọc một hàng yêu cầu tương ứng trong [ma trận truy vết](PROJECT_REQUIREMENTS.md), phần phase trong [kế hoạch](IMPLEMENTATION_PLAN.md) và tài liệu chuyên môn sở hữu quyết định. Ghi đầu vào, tệp dự kiến thay đổi, acceptance criteria và test sẽ chạy.
3. Chuyển status sang DOING khi bắt đầu. Giới hạn thay đổi trong phạm vi task, giữ ID bền vững. Phát hiện sai trong đặc tả thì cập nhật tài liệu sở hữu và nơi tham chiếu cùng thay đổi.
4. Chạy test thích hợp, tự review diff rồi chuyển REVIEW. Khi tiêu chí đạt, ghi bằng chứng và DONE. Với tuần 5–8, task biên soạn có thể DONE khi bài, lab thay thế, review và hướng dẫn chạy trên instance đã đạt. Mỗi ca CMS thiếu sandbox vẫn có trạng thái not-run, điều kiện mở lại và ID ca test. Chỉ dùng BLOCKED cho task không thể giao được đầu ra đã thỏa thuận. Tránh đánh dấu thao tác runtime đã đạt khi chỉ đọc tài liệu.

## Quy ước code

- TypeScript strict. Tách renderer, content loader, scoring, search, timer và storage. Component không gọi LocalStorage trực tiếp. Logic tính điểm và migration là hàm thuần, có test cho input sai. Dùng semantic HTML và token CSS. Mọi tương tác hoạt động được bằng bàn phím.
- Type từ Zod là hợp đồng tại ranh giới compiler/import. Validate trước khi ghi. Chỉ render loại node/URL được cho phép; không thực thi code người dùng lưu. Không trộn Markdown bài với hard-coded JSX cho từng ngày. Giữ assets dùng được dưới subpath.
- .NET sample giữ domain, data access và trình bày tách biệt ở mức đã học. Dùng tên C# có nghĩa, PascalCase cho public members, truyền dependency qua constructor và CancellationToken khi thao tác cần hủy. Snippet lấy từ file được build hoặc ghi rõ chỉ minh họa.
- Khóa toolchain và dependency sau khi test, ghi lệnh tái tạo. Không đưa connection string có credential, license, binary CMS chưa rõ quyền, database thật hoặc dữ liệu cá nhân vào Git/artifact.

## Biên soạn theo một ngày

**Gói đầu vào cho một lượt** gồm dòng Dnn trong [curriculum](CURRICULUM.md), milestone của tuần, glossary liên quan, [lesson template](LESSON_TEMPLATE.md), [schema](CONTENT_SCHEMA.md), mục version thích hợp, starter/solution của ngày trước và ghi chú vấn đề còn mở. Chỉ lấy source liên quan đến chủ đề. Với một tuần mới, lập danh sách kiến thức mỗi ngày chịu trách nhiệm để tránh lặp và dùng trước prerequisite.

**Đầu ra cho một ngày** gồm Markdown, exercise/quiz records, sample hoặc diff capstone, nguồn chính thức và bằng chứng. Viết tiếng Việt có dấu. Giữ tên API, thuật ngữ kỹ thuật tiếng Anh và giải thích lần đầu. Thay “hiểu khái niệm” bằng hành vi có thể quan sát. Ví dụ từ đơn giản tới capstone. Nếu so sánh với JS/TS/React, chỉ rõ chỗ phép so sánh hết hiệu lực. Không dùng placeholder, filler, link thay lời giảng hay câu hỏi đánh đố.

**Review hai lượt.** Lượt kỹ thuật thử sample và kiểm source/phiên bản. Lượt sư phạm đóng solution, làm bài theo đúng prerequisite, kiểm đủ 120 phút và giải thích từng lựa chọn. Có thể tách lượt thực hiện khỏi lượt soạn bằng một phiên agent mới với cùng bộ input giới hạn. Cuối tuần, review cả bảy ngày về ngôn ngữ, progression, seed, quiz tổng hợp và tính liên tục của source. Bàn giao ngắn gồm ngày đã xong, thay đổi glossary, trạng thái milestone, test đã chạy, điều còn thiếu và task kế tiếp.

## Quy tắc version, nguồn và bằng chứng

Ưu tiên Microsoft Learn cho C#/.NET/ASP.NET và docs.kentico.com đúng thế hệ/tab. Đối chiếu quyết định ở [kiến trúc kỹ thuật](TECHNICAL_ARCHITECTURE.md). Trước khi đưa source của bên khác vào bản build, kiểm giấy phép gốc, quyền phân phối và yêu cầu ghi công. Khi có thể hãy dùng source tự viết. Ghi link trực tiếp, ngày kiểm, track, TFM và package/hotfix. Không suy diễn từ tên namespace giống nhau. Nhãn deprecated cần thông báo của hãng. Trường hợp chưa biết ghi unverified, nêu bằng chứng nào còn thiếu.

Tách ba mức docs/build/instance. Test mapper trên fixture không chứng minh preview, cache invalidation, role editor hoặc staging chạy đúng. Khi không có license, giao bài thay thế có giá trị học tập, đánh dấu từng thao tác CMS cần làm sau. Khi biết version dự án thật, audit những bài bị ảnh hưởng trước khi đổi baseline.

## Checklist trước bàn giao

Đối chiếu [test strategy](TESTING_STRATEGY.md), review thay đổi tệp tham chiếu, heading, ID, version và points. Ghi kết quả theo mẫu “Task | thay đổi | lệnh/phiên bản | kỳ vọng | quan sát | giới hạn | task tiếp”. Lỗi môi trường phải hiện trong báo cáo. Không deploy, tạo tài khoản, gửi source/backup cá nhân ra dịch vụ ngoài hoặc ghi việc chưa làm thành DONE.
