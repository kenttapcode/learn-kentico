# Corporate Website CMS · tám milestone liên tiếp

## Sản phẩm và dữ liệu

Visitor đọc nội dung public. Editor quản lý nội dung và landing page. Developer chịu trách nhiệm code, tính đúng của truy vấn và phát hành. Dùng dữ liệu tổng hợp, không mang nội dung hay tài khoản doanh nghiệp vào lab. Static learning site chỉ hiển thị brief, checklist, link starter và reference. CMS chạy ở môi trường riêng.

Article có ID ổn định, title, slug, summary, body, category, publish state, ảnh/alt, SEO title/description và culture tùy giai đoạn. Category có ID, title và slug. Node có parent, thứ tự và cờ hiển thị menu. Khi vào CMS, ánh xạ chúng sang page types/fields phù hợp, dùng system fields khi có; không tự tạo cờ publish thay workflow CMS. Home/About/Articles là phần của cây điều hướng. Contact submission dùng dữ liệu giả.

Fixture nhỏ D09 có ID 3 public, 2 draft, 1 public. Mở rộng seed để có ít nhất hai trang kết quả, hai category, hai culture, một article không có ảnh, một tiêu đề trùng, một trang ẩn khỏi menu và một category rỗng. Giữ snapshot trước publish và sau publish để đối chiếu.

Mỗi thư mục `samples/mNN/` có `starter/`, `solution/` và hướng dẫn chạy, test, seed/evidence. Starter kế thừa kết quả milestone trước. Ghi diff nghiệp vụ cần thêm, lệnh reset dữ liệu lab và output mong đợi. Nếu sample CMS không được phân phối, cung cấp phần code tự viết, reference diff và cách tạo project từ installer hợp lệ. Không đóng gói license hoặc DB của khách hàng. M01–M08 có ZIP tải từ D07, D14, D21, D28, D35, D42, D49 và D56. M05–M08 có fixture và code bridge .NET. Các ca runtime CMS được liệt kê trong [CMS-01](../samples/lab-notes/KX13.md) và [checklist P8](../samples/lab-notes/KX13-P8.md).

## M01 · Console Article Manager

- **User story.** Editor quản lý bài viết bằng ID từ CLI.
- **Starter.** Từ console trống và ba bản ghi mẫu.
- **Yêu cầu và trình tự triển khai.** Tạo Article có ID và title bắt buộc. Tách parse input khỏi method tạo/sửa. Chọn List để duyệt và Dictionary nếu cần tra cứu. Viết vòng menu tạo, sửa, liệt kê và tìm.
- **Tiêu chí nghiệm thu.** Tạo ID mới, đổi title hợp lệ, tìm ID thiếu, nhập sai kiểu hoặc title trống. CLI vẫn nhận lệnh tiếp, số bản ghi chỉ tăng sau tạo hợp lệ.
- **Bằng chứng và lời giải tham chiếu.** Transcript bốn lệnh và các ca input sai. Solution minh họa quy tắc domain và cách lưu trong bộ nhớ. Thư mục bàn giao `samples/m01/solution/`.

## M02 · ArticleService và repository

- **User story.** Người dùng lọc danh sách, lật trang và có thể hủy thao tác đang chờ.
- **Starter.** Giữ CLI và Article từ M01.
- **Yêu cầu và trình tự triển khai.** Định nghĩa contract đọc bài, viết in-memory repository. Chuyển lọc, chiếu và sắp xếp vào service, inject dependency vào CLI. Thêm paging sau sort, truyền token cho thao tác bất đồng bộ.
- **Tiêu chí nghiệm thu.** Không lẫn draft vào listing public. Trang 1 và 2 không lặp ID. Fake repository thay được qua constructor. Có ca cancellation.
- **Bằng chứng và lời giải tham chiếu.** Test service và output CLI trên cùng fixture. Solution cho thấy điểm materialize query. Thư mục bàn giao `samples/m02/solution/`.

## M03 · Website ASP.NET Core MVC

- **User story.** Visitor đi từ Home tới bài viết và nhận trang hợp lệ khi mở link trực tiếp.
- **Starter.** Mang domain, seed và contract M02 sang MVC app.
- **Yêu cầu và trình tự triển khai.** Đăng ký service trong host. Tạo Home, About, Listing, Detail; tách ViewModel cho card và detail. Dùng layout/partial. Thêm form sửa thử với validation và redirect.
- **Tiêu chí nghiệm thu.** Bốn trang mở qua URL. ID thiếu trả 404. Input sai hiển thị lỗi và không đổi dữ liệu; reload sau POST thành công không gửi lại.
- **Bằng chứng và lời giải tham chiếu.** Bảng URL/status, ảnh form sai và đúng. Solution giữ repository vắng khỏi Razor. Thư mục bàn giao `samples/m03/solution/`.

## M04 · SQL Server và quyền sửa bài

- **User story.** Editor sửa nội dung bền vững, visitor chỉ đọc public.
- **Starter.** Website M03, database lab trống và cấu hình kết nối local.
- **Yêu cầu và trình tự triển khai.** Tạo CorporateSqlLab bằng SQL viết tay và kiểm seed bằng SSMS. Trỏ EF Core adapter tới CorporateMvcLab mới, áp dụng migration, nạp cùng seed rồi kiểm CRUD. Áp dụng auth cookie, role editor, validation phía server, antiforgery và xử lý lỗi.
- **Tiêu chí nghiệm thu.** Restart vẫn thấy dữ liệu. Qua HTTP, khách chưa login và user thiếu role không ghi được. Input title trống không tạo record. Migration chỉ áp dụng vào DB lab.
- **Bằng chứng và lời giải tham chiếu.** Kết quả chạy từ DB mới, test service và form, bảng quyền. Solution kèm seed tổng hợp. Thư mục bàn giao `samples/m04/solution/`.

## M05 · Nguồn nội dung Xperience 13

- **User story.** Editor quản lý Article, Category, ảnh và trạng thái publish trong CMS.
- **Starter.** Giữ contract M04 và ViewModel. Cần CMS có license để làm phần admin.
- **Yêu cầu và trình tự triển khai.** Đọc Dancing Goat để nhận diện app. Thiết kế cây, page types/fields và generated classes. Ở M05, tái sử dụng controller và route tuần 3 để kiểm adapter trước buổi content tree routing D36. Tắt luồng CRUD của lab EF trong live site dùng CMS. Editor thực hiện thay đổi Article qua administration để giữ workflow và publishing. Thử ảnh dùng chung, attachment, draft và publishing.
- **Tiêu chí nghiệm thu.** Bài public hiện đúng title/category/ảnh; ảnh thiếu có fallback. Editor xem được thay đổi draft, visitor còn thấy bản publish trước đó. Ghi hotfix thực tế.
- **Bằng chứng và lời giải tham chiếu.** Fixture cho mapping và phiếu kiểm editor/visitor. Solution tách sample có thể phân phối với hướng dẫn cài Kentico tại máy. Thư mục bàn giao `samples/m05/solution/`.

## M06 · Nội dung động, đa ngôn ngữ và cache

- **User story.** Visitor tìm bài theo ngôn ngữ, lọc category, điều hướng qua breadcrumb và related.
- **Starter.** Cây CMS và adapter M05. Chuẩn bị hai culture vi-VN/en-US.
- **Yêu cầu và trình tự triển khai.** Nối content tree routing, xử lý 404. Xây menu/breadcrumb theo cây. Tìm từ khóa trong tiêu đề/tóm tắt, giữ sort/paging ổn định. Map SEO với fallback; related cùng category, loại chính bài. Tách cache theo site/culture/điều kiện query và bảo vệ preview.
- **Tiêu chí nghiệm thu.** Menu tôn trọng thứ tự và cờ ẩn. Link giữ culture và filter. Không lẫn draft hoặc ngôn ngữ qua cache. Publish làm mất hiệu lực dữ liệu liên quan. Không kết quả vẫn render được.
- **Bằng chứng và lời giải tham chiếu.** Ảnh hoặc log cho hai culture, cache lạnh/ấm, draft/publish, ID từng trang. Solution có test filter, mapper và cache-key inputs. Thư mục bàn giao `samples/m06/solution/`.

## M07 · Page Builder và Contact Form

- **User story.** Editor ghép landing page theo template, visitor xem và gửi form liên hệ.
- **Starter.** Live site M06, cây có trang dùng Page Builder; chuẩn bị starter dùng lại cho 4 widget sau Hero.
- **Yêu cầu và trình tự triển khai.** D43 đặt editable area. D44 xây Hero. D45 hoàn thiện FAQ và CTA. D46 tạo section bố cục và Image and Text. D47 tạo template và Article Listing. D48 dùng Form Builder với custom component chủ đề, kiểm validation/submission.
- **Tiêu chí nghiệm thu.** Năm widget render độc lập. Section có zones, page templates dùng lại được, editor đổi thứ tự và cấu hình. Form lỗi không lưu, form hợp lệ tạo một submission. Ảnh có alt và CTA không sinh link hỏng.
- **Bằng chứng và lời giải tham chiếu.** Checklist editor và HTML public. Solution gồm đăng ký component, properties, view, hướng dẫn thiết lập admin và test logic độc lập. Thư mục bàn giao `samples/m07/solution/`.

## M08 · Phát hành và bàn giao

- **User story.** Developer tiếp nhận ticket, sửa được lỗi và biết đưa code, cấu hình, nội dung qua các môi trường.
- **Starter.** Website M07, ticket category cho listing widget, một lỗi related và seed cố định.
- **Yêu cầu và trình tự triển khai.** Trace request. Bổ sung chọn category, viết regression test related, đo performance trước/sau. Lập runbook build, test, phát hành admin/live site, xử lý dữ liệu CI/staging theo mục đích, backup và rollback.
- **Tiêu chí nghiệm thu.** Regression test bắt lỗi trước sửa và qua sau sửa. Liệt kê artifact, nguồn/đích, smoke test public/editor, người chịu trách nhiệm rollback. Ghi điều kiện còn thiếu nếu chưa diễn tập staging.
- **Bằng chứng và lời giải tham chiếu.** Patch, test, bảng đo và runbook. Solution cho thấy diff từ M07, test đã chạy và giới hạn vận hành. Thư mục bàn giao `samples/m08/solution/`.

## Thực hành khi chưa có sandbox

| Milestone | Bài có thể làm ngay và kết quả kiểm được | Khi có instance |
|---|---|---|
| M05 | Map fixture có bài thiếu ảnh sang ArticleDetail qua contract ở M04. Trả đúng title, category và fallback cho ảnh trống. | Chạy adapter trên page type đã sinh class, so kết quả với dữ liệu editor vừa publish. |
| M06 | Với cùng slug ở hai culture, test menu, breadcrumb và page kết quả có hai bản ghi trùng ngày đăng. Sắp theo ngày rồi ID để phân trang trên seed cố định. | So preview với public, thử đổi culture và publish khi cache đang ấm. |
| M07 | Trong MVC local, render view Hero hai lần từ hai bộ properties. Kiểm title độc lập, alt cho ảnh và hành vi khi thiếu ảnh. | Đăng ký widget, tạo hai instance bằng editor, lưu cấu hình rồi mở lại. Gửi thử Contact Form và kiểm submission. |
| M08 | Chạy regression test related articles. Phân loại một thay đổi Razor, một page type và một bài vừa publish vào runbook. | Diễn tập log deploy, đồng bộ object/page được hỗ trợ và smoke test trên hai instance cùng phiên bản. |

Mỗi ca ghi riêng kết quả theo môi trường. Với pagination, ghi cả giới hạn của Skip/Take nếu dữ liệu thay đổi giữa hai lần lấy trang. [Microsoft Learn về pagination](https://learn.microsoft.com/en-us/ef/core/querying/pagination).

## Feature matrix

| Feature | Milestone/ngày chịu trách nhiệm | Phép kiểm cuối |
|---|---|---|
| Home Page, About Us | M03 · D15–19 | Mở trực tiếp cả hai URL, dùng chung layout. |
| Article Listing và Article Detail | M03→M06 · D16, D33, D38 | List dẫn tới đúng detail; thiếu bài trả 404. |
| Category Filtering, Search and Pagination | M06 · D37, D40 | Giữ filter khi sang trang, thứ tự ổn định, xử lý kết quả rỗng. |
| Dynamic Navigation, Dynamic Breadcrumb | M06 · D39 | Dữ liệu cây quyết định menu và chuỗi cha. |
| Related Articles | M06/M08 · D40, D52 | Cùng category, không lặp bài hiện tại. |
| Media Library, Multilingual Content, SEO Metadata | M05/M06 · D34, D38, D41 | Ảnh đúng, culture đúng, HTML có title/description và fallback. |
| Hero Banner, FAQ, CTA | M07 · D44–45 | Editor sửa thuộc tính độc lập giữa hai instance widget. |
| Image and Text, Custom Sections | M07 · D46 | Thêm section một/hai cột, đưa widget vào zone và đọc được trên mobile. |
| Article Listing Widget, Page Templates | M07/M08 · D47, D51 | Chọn Landing hoặc Content template, query theo category widget. |
| Contact Form | M07 · D48 | Gửi sai không lưu, dữ liệu hợp lệ thấy trong submissions của lab. |
| Caching, Unit Tests | M06/M08 · D41, D52–55 | Không rò draft/culture. Regression test bảo vệ mapper/service và lỗi đã sửa. |

## Final assessment D56

Trong 120 phút, dành 20 phút trace một URL, 40 phút sửa ticket và bổ sung test, 20 phút giải thích cách đưa thay đổi qua môi trường, 20 phút quiz tổng hợp, 20 phút đối chiếu bằng chứng. Rubric 100 điểm gồm trace đúng luồng (20), feature/sửa lỗi đạt AC (25), test có ca biên (20), hiểu public/preview/culture và version (15), runbook có rollback (10), quiz tổng hợp (10, quy đổi từ phần trăm). Mốc tự đánh giá đề xuất 75/100. Báo điểm theo nhóm để chọn ngày ôn. Nếu thiếu instance, ghi riêng thao tác CMS/staging chưa nghiệm thu, kể cả khi điểm kiến thức đạt.
