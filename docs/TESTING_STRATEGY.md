# Chiến lược kiểm thử và bằng chứng

## Phạm vi và lệnh dự kiến

P1 chỉ kiểm tài liệu. Các lệnh dưới đây là giao diện CI cần cung cấp ở P2–P10. Chưa có package hoặc solution trong lần bàn giao này.

| Lớp | Cách chạy dự kiến | Điều kiện đạt |
|---|---|---|
| Content | `npm run content:check` trên corpus và fixture âm/dương | Kiểm shape, reference graph, counts theo chế độ, heading, snippets, choices, compatibility, đường dẫn tệp |
| Frontend | `npm ci`, `npm run typecheck`, `npm test`, `npm run build` | Vitest/RTL qua, build reproducible theo lockfile, không cần secret/backend |
| E2E và accessibility | `npm run test:e2e` trên bản build đã serve | Playwright qua trên desktop/mobile, kiểm accessibility tự động và thủ công |
| .NET | `dotnet --info`, `dotnet restore`, `dotnet build --no-restore`, `dotnet test --no-build` tại solution của milestone | Log ghi SDK, TFM, sample, seed và output. Chạy console từ starter và solution bằng `dotnet run --project` với đường dẫn project ghi trong lab |
| SQL Server | Tạo DB lab riêng, áp dụng migration, seed, test bằng HTTP/SQL, lặp từ DB sạch | Kết quả CRUD và số dòng đúng, không thao tác vào DB CMS |
| CMS | Build với đúng package, kiểm admin/live site bằng tài khoản editor và visitor, staging trên hai instance cùng phiên bản | Evidence theo từng hành vi. Thiếu môi trường ghi not-run và điều kiện chạy lại |
| Hosting | Serve dist ở root và dưới prefix cố định, làm mới deep link, kiểm network | HTML/asset/payload/index đều tải đúng, không gửi dữ liệu cá nhân ra mạng |

## Kiểm thử lab tuần 1–2

Chạy `npm run build` rồi `npm run test:lab`. Bộ kiểm giải nén thư mục từng bài từ ZIP chung vào thư mục tạm, dùng SDK từ global.json, build, đối chiếu kết quả mẫu và chạy hai bài tập sau khi điền lời giải trong giáo trình. Với D13, lệnh kiểm build qua Corporate.slnx. Lần restore đầu cho D13 và M02 dùng NuGet.

D07 kiểm transcript gồm lệnh lạ, ID sai, lệnh tạo trùng, title trống, tìm ID thiếu, tiêu đề tiếng Việt và trạng thái cuối. D14 chạy hai ca hồi quy trên starter để xác nhận lỗi, áp dụng sửa và chạy lại trên starter lẫn reference. Ca token dùng một repository fake giữ task đang chờ để kiểm tín hiệu hủy mà không phụ thuộc thời gian phản hồi của server.

## Kiểm thử MVC và SQL tuần 3–4

Chạy `npm run build`, rồi `npm run test:mvc`. Bộ kiểm mở các thư mục d15, d21 và d28 từ ZIP chung, build .NET vào thư mục tạm và gọi Kestrel bằng HTTP loopback. D15 xác nhận thứ tự request, controller, Razor và response theo cùng TraceId. D21 kiểm route, trạng thái rỗng, form và redirect. Hướng dẫn đặt breakpoint nằm trong bài D15 và hướng dẫn lab M03.

Đặt `P6_SQL_SERVER` trỏ đến instance lab có quyền tạo hai database để chạy thêm D28. Bài test khởi tạo schema D22 khi database mới, chạy migration EF trong database riêng, chạy MSTest, kiểm quyền guest/reader/editor, tạo draft, sửa, restart rồi xóa đúng draft. Trường hợp Production và database không truy cập được kiểm status 500 cùng trang lỗi chung.

## Kiểm thử nhánh Kentico và fixture tuần 5–6

Chạy `npm run build` rồi `npm run test:kentico`. Bộ kiểm giải nén D35 và D42, chạy Trace của M05, build KenticoBridge và chạy unit test cùng HTTP của M06. Các ca preview, culture và invalidation trong suite dùng fixture. Ca runtime Kentico dùng ma trận KX-P7 và trạng thái riêng. [Báo cáo CMS-01](../samples/lab-notes/KX13.md)

## Kiểm thử Builder và phát hành tuần 7–8

Chạy `npm run build:release` rồi `npm run test:builder`. Suite giải nén D49/D56, build Kentico BuilderBridge, kiểm năm widget, asset và HTTP form fixture. Test tạo một lỗi related trong thư mục tạm để quan sát test đỏ và kiểm xanh sau khi phục hồi predicate. Bench ghi lượt gọi nguồn fixture trên cùng seed. Artifact Release được phục vụ trên loopback để chạy smoke test, còn checklist editor, CI, staging và rollback CMS có mã ca riêng. [Ma trận sandbox P8](../samples/lab-notes/KX13-P8.md)

## Kiểm thử tài sản dùng chung P9

Chạy `npm run content:check -- --release` và `npm test` để kiểm heading, snippet dùng chung, các đường dẫn trong ZIP và chỉ mục. Sau `npm run build:release`, chạy `npm run test:e2e`. Kịch bản P9 tải một ZIP rồi tìm thư mục lời giải của tám milestone, kiểm checklist đã lưu sau reload, mở URL độc lập của từng mục tra cứu và kiểm focus tại heading đích sau khi đi từ Search qua glossary.

## Kiểm phát hành P10

Sau khi cài sạch và build release, chạy `npm run release:check` để kiểm tệp phát sinh ngoài phạm vi, JSON cũ và ZIP khác allowlist. Playwright chạy Axe trên các màn hình chính với theme sáng/tối và kiểm điều hướng, quiz, clipboard, backup bằng bàn phím. Chạy lại ca `tests/e2e/release.pw.ts` với `PW_SERVE_ROOT=1` để kiểm cùng artifact tại root. Workflow GitHub Actions dùng hai job cho website và lab đã đóng gói. Ca SQL tích hợp cần `P6_SQL_SERVER`, còn Kentico runtime tiếp tục theo các ma trận sandbox.

## Bộ test phân biệt được lỗi

| ID | Thiết lập và thao tác | Kỳ vọng quan sát |
|---|---|---|
| CT01 | Dùng fixture hợp lệ, rồi lần lượt nhân đôi ID, bỏ parent, tạo vòng prerequisite | Fixture độc lập qua; mỗi bản lỗi bị chặn kèm tệp và field |
| CT02 | Xóa explanation của một distractor, tạo answer ngoài choices, để snippet trỏ sai region | Build không xuất bản corpus lỗi |
| CT03 | Thiếu một ngày, thiếu một milestone hoặc bài chính chỉ có một exercise | Release yêu cầu đủ payload. Bản P5 có lịch 56 ngày và payload D01–D14. Mở D01 từ Dashboard, mở D09 từ Roadmap, và kiểm tra ngày dự kiến D15 có đường quay về Roadmap. Bài có payload vẫn phải đạt toàn bộ quy tắc bài chính. |
| CT04 | Đổi title giữ ID và trực tiếp mở URL cũ | Bài vẫn mở, bookmark và tiến độ còn nguyên |
| CT05 | Xóa runtime của Kentico sample, đổi tag deprecated nhưng thiếu source | Validator chặn thiếu metadata; reviewer chặn khẳng định thiếu bằng chứng |
| UI01 | Dùng Tab/Enter/Escape mở sidebar, search, accordion, quiz và backup | Focus rõ, đúng thứ tự, không kẹt drawer, đóng trả focus. Screen reader nghe tên control và feedback |
| UI02 | Xem 320px, tablet, desktop, zoom 200%, theme light/dark | Văn bản wrap, code cuộn trong block, không mất thao tác; TOC/heading không che nội dung |
| UI03 | Copy code và giả lập clipboard bị từ chối | Copy thành công đúng code, fallback cho chọn/copy thủ công |
| PG01 | Ghi note nhiều dòng, bookmark, scroll, complete; reload và mở ở cả hai center | Dữ liệu và vị trí bài đúng, trạng thái đồng bộ, không tự complete khi xem lời giải |
| PG02 | Fake clock: đọc có tương tác, ẩn tab, sleep, bỏ idle 5 phút rồi quay lại | Chỉ cộng khoảng active/visible, không cộng bù thời gian ở tab ẩn |
| PG03 | Cấm storage hoặc làm đầy quota giữa lúc ghi | Cảnh báo hiển thị, phiên mới vẫn còn trong RAM và xuất được, không báo đã lưu |
| BK01 | Export trên thiết bị A, import trên B, kiểm preview rồi confirm | B nhận ghi chú UTF-8, code, theme, scroll, attempts và checklist tương đương |
| BK02 | Thử file hỏng, course khác, version tương lai, cancel và ghi thất bại | Không thay snapshot trước đó; nêu lý do; version cũ chỉ nhận nếu có migration đã test |
| QZ01 | Câu multi đúng A+C, thử A, A+B+C, C+A | Hai ca đầu 0 điểm, ca cuối 1 điểm. Giải thích hiển thị sau submit |
| QZ03 | Làm quiz ở revision 1, đổi nội dung và đáp án ở revision 2, xuất rồi nhập backup sang trình duyệt khác | Review lần cũ hiện nguyên đề, lựa chọn, lời giải và điểm ở revision 1. Nếu thiếu revision 1, giữ điểm và báo thiếu bản đề. |
| QZ04 | Kiểm corpus cuối và mở D55, D56 | Có 48 quiz bài, 8 quiz tuần, 1 final. Ôn tuần 8 và final có hai ID, hai attempt riêng. |
| QZ02 | Quiz A làm 2/5 rồi 4/5; B làm 3/5 | Điểm dashboard 70%, lịch sử A vẫn có hai lần; đổi revision vẫn review được câu cũ |
| EX01 | Chọn tuần, tag, độ khó và trạng thái; đánh dấu xong từ Lesson | Kết quả là giao bốn điều kiện, center phản ánh thay đổi, xóa lọc phục hồi danh sách |
| SR01 | Tìm “phan trang”, “phân trang”, “IPageRetriever”, một chuỗi code và một thuật ngữ glossary | Trả đúng heading, định danh nguyên có thứ hạng tốt, không lộ notes/lời giải ẩn |
| DS01 | Hoàn thành 1 bài chính và 1 review, làm sai một quiz | Tổng 2/56, bài chính 1/48, review 1/8; có bài cần ôn, Học tiếp đúng vị trí |
| CS01 | Chạy seed draft/public và sort có giá trị hòa, phân trang liên tiếp | ID đúng thứ tự và không trùng. Test kiểm data trước/sau ToList riêng ở D10 |
| DB01 | DB mới → migration → seed → CRUD → restart | D22 dùng CorporateSqlLab và COUNT theo ID bài để nhóm rỗng có số đếm 0. D23 chạy migration đầu trên CorporateMvcLab trống, CRUD bền vững và kết quả đếm khớp cùng seed. |
| MVC01 | GET trang có/không có ID, POST input sai rồi đúng, thử visitor/editor | 200/404 đúng, validation không ghi, redirect đúng, quyền role được áp dụng |
| KX01 | Public và editor nhìn cùng bài trước/sau thay đổi draft và publish; lặp với 2 culture | Visitor chỉ thấy bản public, editor thấy bản cần preview, cache không lẫn culture |
| KX02 | Editor ghép năm widget vào sections/templates, đổi thuộc tính một widget, gửi Contact Form | Cấu hình độc lập, UI public đúng, validation và submission quan sát được trong admin |
| KX03 | Hai instance lab cùng version, backup, triển khai code, chuyển một thay đổi page/object hỗ trợ, kiểm tra rollback | Runbook đủ artifact, nguồn/đích và kết quả smoke test. Chỉ một instance thì staging vẫn not-run |
| RL01 | Mở `/kentico-learning/#/lesson/d09?section=examples`, refresh rồi tìm kiếm | Không 404 asset hoặc JSON, section đúng. Không có license, credential hay CMS binary trong dist |

## Dữ liệu, review và cách báo cáo

Dùng fixture có ID ổn định từ [capstone](CAPSTONE_PROJECT.md), một backup v1 hợp lệ và các file lỗi độc lập. Fake clock cho timer và adapter in-memory có khả năng ném lỗi cho storage. Test EF Core quan trọng về SQL translation phải chạy trên SQL Server. Test List/in-memory chỉ chứng minh logic trên dữ liệu đó.

Mỗi bài được đọc thử từ đầu vào của ngày tương ứng. Reviewer kỹ thuật tra namespace/API/TFM, chạy sample có thể chạy, xem expected output, đáp án và ca biên. Reviewer sư phạm làm starter trước khi xem solution, kiểm prerequisite, thuật ngữ, lời giải và thời lượng. Bằng chứng gồm ngày, ID, commit hoặc contentVersion, bộ SDK/package/hotfix, dữ liệu, lệnh hoặc thao tác, kỳ vọng, kết quả và giới hạn. Che thông tin nhận diện và secret trong log/ảnh.

Ví dụ ghi nhận hợp lệ cho KX01 trước khi có sandbox là “docs: pass theo tài liệu page retrieval, instance: not-run do chưa có quyền editor, cần hai culture và một trang có draft để thử”. Không dùng output biên soạn trước làm log. Với fail, ghi cách tái kiểm sau sửa. Với not-run, nêu dependency, owner task và điều kiện mở lại. Báo cáo release liệt kê riêng các ca này.

**Kiểm P1.** So inventory chính xác 11 Markdown với [yêu cầu](PROJECT_REQUIREMENTS.md). Đếm ngày, phân loại review/final, cộng thời lượng chính và kiểm có thực hành/AC mỗi dòng. Kiểm ID task duy nhất, dependency tồn tại/không vòng, trace requirement→task, link nội bộ và đủ tám milestone. Chỉ P2 sau khi duyệt tài liệu.

## Kiểm lộ trình nhập môn và bài thực hành

Chạy test:lab trên artifact release để đối chiếu bốn thư mục nhập môn, ca D01 quan sát bản build và runtime, cùng vùng sửa trong thân hàm ở D02–D13. test:mvc build project thực hành riêng trong từng thư mục d16 đến d20 và áp dụng đáp án binding/validation trước khi gửi request. test:e2e kiểm nhập backup 0.6.0, resume bài cũ, đánh dấu nhập môn, tải lại và xuất backup. Mẫu SQL D28 cần một SQL Server lab riêng.

Lượt học thử có người tham gia cần một developer biết JS/TS/React, mới với C#. Người học tự thao tác từ nhập môn 1 tới D03, đóng lời giải trước lần tự làm đầu tiên. Ghi số phút thực tế mỗi buổi, câu hướng dẫn phải đọc lại, dòng đầu tiên cần gợi ý, và kết quả dự đoán so với kết quả chạy. Giữ nhãn thời lượng dự kiến cho đến khi đã có số liệu.
