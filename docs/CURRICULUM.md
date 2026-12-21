# Chương trình 56 ngày

Dành cho developer đã biết JS/TS và React. Bắt đầu với bốn buổi nhập môn bên dưới nếu chưa từng viết C#. Học sáu bài chính mỗi tuần, sau đó ôn trên chính Corporate Website CMS. Tổng 48 × 120 phút = 96 giờ chính. Dự trù 90 phút mỗi buổi ôn tuần 1–7 và 120 phút cho đánh giá cuối. Nếu học cả tám buổi đánh giá, tổng dự kiến là 108 giờ 30 phút. Mọi ngày đều mở tự do. Cột đầu vào là kiến thức nên có, không phải điều kiện khóa giao diện.

Một ngày chính gồm 10 phút ôn, 30 phút đọc và phân tích ví dụ, 55 phút viết/chạy code, 15 phút quiz và 10 phút sửa lỗi. Hai bài tập bắt buộc nằm trong 55 phút, bài mở rộng làm sau. Nếu cài công cụ lâu, tải trước theo checklist. Khi thiếu CMS, làm phần dữ liệu mẫu và giữ thao tác editor trong danh sách chờ thực hành. Xem [tám milestone và rubric](CAPSTONE_PROJECT.md) và [cấu trúc bài](LESSON_TEMPLATE.md).

## Nhập môn trước D01

Bốn buổi 45 phút dành cho developer đã biết JS/TS/React và mới học C#. Lần lượt chạy console và sửa lời chào, khai báo biến và in chuỗi, viết if/else và foreach, rồi viết hàm Banner có tham số và return. Mỗi buổi có thư mục riêng trong ZIP cả khóa, một bài tự làm và kết quả để đối chiếu. Ba giờ nhập môn có tiến độ riêng. Cả nhập môn và 56 ngày chuyên môn đều mở tự do. Tổng dự kiến khi học cả nhập môn và tám buổi đánh giá là 111 giờ 30 phút.

## Tuần 1 · C# và Console Article Manager

| Ngày | Chủ đề | Đầu vào | Phút | Sau buổi học có thể | Thực hành trong M01 | Cách đánh giá |
|---|---|---|---|---|---|---|
| D01 | SDK, runtime, .NET và .NET Framework | Kinh nghiệm JS/TS | 120 | Phân loại đúng console, live site và admin theo runtime. | Kiểm tra SDK, đổi lời chào, so bản DLL cũ với dotnet run và đọc runtime của tiến trình. Quan sát project file và target framework. | Chạy lại từ terminal mới, chỉ ra SDK dùng để build và runtime dùng để chạy. |
| D02 | Kiểu dữ liệu, nullable và chuyển kiểu | D01 | 120 | Chọn kiểu cho ID, tiêu đề, ngày đăng tùy chọn. | Đọc ID từ input bằng TryParse, phân biệt giá trị trống với số 0. | Dữ liệu rỗng, chữ, số 0 và số âm trả null. Chuỗi “007” trả 7. Ngày trống hiển thị Draft. |
| D03 | Operator, control flow, method, parameter và exception | D02 | 120 | Tách lệnh CLI thành method có đầu vào và kết quả rõ. | Viết method nhận ID qua parameter, dùng toán tử so sánh để kiểm ID và phân biệt input sai với exception. | Nhập lệnh lạ rồi nhập lệnh đúng, chương trình vẫn tiếp tục. |
| D04 | Class, constructor, property và access modifier | D03 | 120 | Bảo vệ quy tắc tiêu đề bắt buộc bên trong Article. | Tạo Article có ID chỉ đọc, cho đổi tiêu đề qua method kiểm tra dữ liệu. | Tiêu đề chỉ chứa khoảng trắng bị từ chối, lần sửa hợp lệ giữ nguyên ID. |
| D05 | Interface, abstract class và đa hình | D04 | 120 | Giải thích khi nào dùng interface, inheritance hoặc composition. | Viết hai formatter cho Article qua một interface, đối chiếu abstract base với composition. | Cùng một hàm in nhận được cả hai formatter, không kiểm tra kiểu cụ thể. |
| D06 | Array, List, Dictionary và generic | D05 | 120 | Chọn collection cho tra cứu theo ID và duyệt danh sách. | Hoàn thiện các lệnh tạo, sửa, tìm, liệt kê. So sánh IEnumerable với collection có thể sửa. | Tạo hai bài, cập nhật một bài, tìm ID thiếu, liệt kê đúng hai bản ghi. |
| D07 | Ôn C# và nghiệm thu CLI | D06 | 90 | Tự lần theo một lỗi null hoặc input sai. | Chạy lại bốn lệnh, sửa lỗi trong bản starter được giao, giải thích lựa chọn collection. | Nộp transcript ca biên, đối chiếu M01 và làm quiz tuần. |

## Tuần 2 · C# nâng cao và service truy vấn

| Ngày | Chủ đề | Đầu vào | Phút | Sau buổi học có thể | Thực hành trong M02 | Cách đánh giá |
|---|---|---|---|---|---|---|
| D08 | Lambda, delegate và extension method | D07 | 120 | Truyền hành vi lọc qua delegate và đọc cú pháp extension. | Viết bộ lọc Article nhận predicate, biểu diễn cùng điều kiện bằng lambda. | Thay predicate đổi kết quả mà giữ nguyên vòng duyệt. |
| D09 | LINQ trên collection | D08 | 120 | Viết Where, OrderBy và Select cho danh sách bài đã đăng. | Từ seed, lọc bài, phá hòa bằng ID và chiếu sang dữ liệu listing. So với filter/map của JS. | Đối chiếu ID, thứ tự và số phần tử với seed có cả draft. |
| D10 | Deferred execution, IEnumerable và IQueryable | D09 | 120 | Dự đoán lúc query chạy và điểm materialization. | Thêm phần tử trước/sau ToList, viết Skip/Take với thứ tự ổn định. Xem ví dụ provider dịch truy vấn. | Giải thích hai output và vì sao quan sát trên List chưa chứng minh SQL sinh ra. |
| D11 | Task, async/await và CancellationToken | D10 | 120 | Theo dõi cancellation từ caller tới thao tác chờ. | Mô phỏng I/O có độ trễ được ghi nhãn bằng Task.Delay, truyền token, xử lý hủy. | Lần chạy bình thường có kết quả, lần hủy kết thúc trước thời gian chờ. |
| D12 | Dependency Injection và vòng đời service | D11 | 120 | Inject repository vào ArticleService, chọn lifetime có lý do. | Đăng ký service và repository trong console host, tạo hai scope để so sánh instance. | Test cùng scope/khác scope và thay repository bằng fake qua constructor. |
| D13 | SOLID, attribute, NuGet, solution và debugging | D12 | 120 | Tách dependency, lần stack trace qua nhiều project. | Tách domain/service/CLI, đọc package reference và một attribute, đặt breakpoint ở lời gọi query. | Build solution sạch, chỉ ra nơi sửa lỗi sắp xếp và dependency chịu trách nhiệm. |
| D14 | Ôn truy vấn và kiến trúc | D13 | 90 | Giải thích đi từ lệnh tìm đến repository và kết quả. | Review refactor, chạy test filter, page, cancellation, làm quiz tuần. | Đạt checklist M02 và giải thích thời điểm query thực thi. |

## Tuần 3 · Request và giao diện ASP.NET Core MVC

| Ngày | Chủ đề | Đầu vào | Phút | Sau buổi học có thể | Thực hành trong M03 | Cách đánh giá |
|---|---|---|---|---|---|---|
| D15 | MVC và HTTP request lifecycle | D14 | 120 | Vẽ được đường đi từ URL qua endpoint, controller tới HTML. | Tạo live site MVC độc lập dùng ArticleService tuần 2, thêm trang Home. | Theo breakpoint một request và đánh dấu thời điểm Razor render trên server. |
| D16 | Controller, action và IActionResult | D15 | 120 | Chọn View hoặc NotFound theo kết quả lookup. | Tạo action cho About, Listing và Detail, kiểm tra ID không tồn tại. | Trang có dữ liệu trả 200, ID thiếu trả 404. |
| D17 | Routing, attribute và route parameters | D16 | 120 | Dự đoán endpoint cho URL chi tiết và URL không khớp. | Định nghĩa route có constraint, tạo link bằng route values. | Mở detail từ URL trực tiếp và xác định hành vi khi ID không phải số. |
| D18 | Model, ViewModel, DTO và model binding | D17 | 120 | Tách input từ query string khỏi domain entity và dữ liệu view. | Bind bộ lọc, rồi map Article sang listing ViewModel chỉ có trường cần hiển thị. | Thay query string làm đổi filter, view không phụ thuộc repository. |
| D19 | Razor, layout và partial view | D18 | 120 | Dựng trang danh sách có layout dùng lại và view strongly typed. | Tạo layout chung, partial ArticleCard và trạng thái rỗng. So sánh thời điểm render Razor/JSX. | Home và About dùng chung layout, listing rỗng vẫn có heading. |
| D20 | GET, POST, validation và redirect | D19 | 120 | Xử lý form sai và tránh gửi lại khi refresh sau POST hợp lệ. | Viết form sửa tiêu đề với input model, ModelState và Post/Redirect/Get. | Input sai giữ giá trị và báo lỗi, input đúng chuyển trang rồi refresh không ghi thêm. |
| D21 | Ôn luồng MVC | D20 | 90 | Giải thích URL đến view và sửa lỗi binding. | Theo một request GET và một POST, chạy acceptance cho bốn trang. | Báo cáo 200/404/validation, quiz tuần và checklist M03. |

## Tuần 4 · SQL Server và vận hành MVC

| Ngày | Chủ đề | Đầu vào | Phút | Sau buổi học có thể | Thực hành trong M04 | Cách đánh giá |
|---|---|---|---|---|---|---|
| D22 | SQL Server, SSMS, JOIN và GROUP BY | D21 | 120 | Dựng bảng Article/Category và đếm bài theo category. | Dùng SQL viết tay tạo bảng và seed trong CorporateSqlLab. LEFT JOIN từ Category và COUNT(Article.Id) để nhóm rỗng cho kết quả 0. | Đối chiếu tổng với seed và giải thích vì sao LEFT JOIN giữ nhóm rỗng. |
| D23 | EF Core, connection và CRUD | D22 | 120 | Chuyển repository sang SQL Server và đọc SQL của query. | Cho migration tạo bảng trong CorporateMvcLab mới, nạp cùng seed D22, CRUD một bài và kiểm tra sau restart. | Dữ liệu còn sau khởi động lại, xóa bài mục tiêu không ảnh hưởng bài khác. |
| D24 | Razor nâng cao, View Component và Tag Helper | D23 | 120 | Chọn partial hay View Component theo nhu cầu dữ liệu. | Tách danh sách category thành component, tạo link và form với Tag Helpers. | Trang render đúng link và category, view không gọi database. |
| D25 | Configuration, middleware, filters và logging | D24 | 120 | Xác định đúng nơi gắn hành vi toàn request hay riêng action. | Ghi log request và action trong môi trường Development, đọc cấu hình theo environment. | Timeline có thứ tự giải thích được, log không chứa chuỗi kết nối. |
| D26 | Authentication, authorization, cookie và session | D25 | 120 | Phân biệt danh tính, quyền và dữ liệu phiên. | Bảo vệ action sửa bài bằng role editor trên ứng dụng MVC tuần 4, thử ba vai trò. | Khách được yêu cầu đăng nhập, người thiếu quyền bị từ chối, editor sửa được. |
| D27 | Unit test, validation, security và xử lý lỗi | D26 | 120 | Bảo vệ quy tắc domain bằng test và hiển thị lỗi phù hợp. | Thêm test title rỗng và integration test form có antiforgery, kiểm tra trang lỗi production. | Test hợp lệ chạy xanh, form sai không ghi, client không thấy stack trace. |
| D28 | Ôn database và MVC | D27 | 90 | Khôi phục lab từ hướng dẫn và kiểm tra quyền. | Dựng DB mới, chạy migration, seed, test; chuẩn bị installer/license nếu có trước tuần 5. | Người khác lặp lại CRUD, quiz và M04 có bằng chứng. |

## Tuần 5 · Content model trong Xperience 13

| Ngày | Chủ đề | Đầu vào | Phút | Sau buổi học có thể | Thực hành trong M05 | Cách đánh giá |
|---|---|---|---|---|---|---|
| D29 | Cài đặt Xperience 13 và đọc Dancing Goat | D28 | 120 | Nhận diện admin, live site, database và package/hotfix. | Kiểm tra điều kiện lab, vẽ sơ đồ Dancing Goat theo đúng track, ghi phiên bản thực. | Chỉ ra trách nhiệm từng ứng dụng, ghi rõ nếu chưa chạy instance. |
| D30 | Sites, Pages và content tree | D29 | 120 | Lập cây Home/About/Articles, phân biệt node với URL hiển thị. | Tạo cây trên sandbox hoặc thiết kế bản dữ liệu cây để test mapping. | Liệt kê đúng parent, thứ tự menu và site cho từng trang. |
| D31 | Page Types, fields và form controls | D30 | 120 | Thiết kế trường, kiểu và control phù hợp cho Article/Category. | Định nghĩa tiêu đề, tóm tắt, nội dung, category, ảnh và SEO; phân biệt field với editor control. | Tạo hai bài cùng category, diễn giải trường bắt buộc và trường tùy chọn. |
| D32 | Content modeling và generated classes | D31 | 120 | Đọc class sinh từ page type và tách mapper. | Sinh class trên instance hoặc đọc source được phép dùng, map sang ViewModel đã có. | Đổi title trong fixture làm đổi đúng field trên ViewModel, không sửa code sinh. |
| D33 | TreeNode, DocumentQuery và IPageRetriever | D32 | 120 | Giải thích phạm vi site, culture và version khi lấy bài. | Viết adapter Kentico riêng cho Article repository, đối chiếu truy vấn và kết quả mong đợi. | Contract test adapter/fake tách biệt; ghi nguồn và bằng chứng riêng cho truy vấn CMS. |
| D34 | Media, attachment, workflow và publishing | D33 | 120 | Phân biệt tài nguyên dùng lại, file đính kèm và trạng thái nội dung. | Gắn ảnh với alt, sửa draft rồi publish trên lab; chuẩn bị fixture thiếu ảnh. | View có fallback, checklist ghi rõ bản editor và bản public nhìn thấy. |
| D35 | Ôn mô hình CMS | D34 | 90 | Chứng minh nguồn nội dung đi qua adapter tới view. | Trace từ field trong admin đến ArticleDetail, rà soát hotfix và quiz tuần. | M05 ghi kết quả test domain và trạng thái chạy CMS riêng. |

## Tuần 6 · Truy xuất và hiển thị nội dung động

| Ngày | Chủ đề | Đầu vào | Phút | Sau buổi học có thể | Thực hành trong M06 | Cách đánh giá |
|---|---|---|---|---|---|---|
| D36 | Content tree-based routing và custom route | D35 | 120 | Chọn chiến lược routing cho trang nội dung và danh sách. | Nối trang từ content tree tới controller/view và giữ route ứng dụng riêng khi cần. | Trang tồn tại mở đúng culture, URL không có trang trả 404. |
| D37 | Tối ưu truy xuất và repository | D36 | 120 | Chỉ lấy dữ liệu cần cho listing và giới hạn kết quả sớm. | Đẩy điều kiện, sort và paging về nguồn có hỗ trợ, đo số truy vấn. | So kết quả với seed, ghi phép đo hoặc đánh dấu chưa đo trên CMS. |
| D38 | Mapping, service, controller và Razor | D37 | 120 | Hoàn thiện detail có metadata và ranh giới dependency rõ. | Map SEO title/description với fallback, tạo article view và kiểm tra HTML. | Bài thiếu SEO title dùng title, bài thiếu dữ liệu có trạng thái xác định. |
| D39 | Navigation, breadcrumb và page URL | D38 | 120 | Dựng menu và breadcrumb từ cấu trúc nội dung. | Thêm ẩn khỏi menu, thứ tự, active item và đường dẫn cha theo culture. | Trang lồng có đúng chuỗi cha, không hiển thị node bị ẩn trong menu. |
| D40 | Search, filtering, pagination và related articles | D39 | 120 | Kết hợp filter với từ khóa, phân trang ổn định. | Giữ query khi đổi trang, tìm bài cùng category và loại bài hiện tại. | Hai trang không trùng ID, bộ lọc rỗng có thông báo, related không chứa chính nó. |
| D41 | Preview, caching, dependency và localization | D40 | 120 | Tách draft/public, key theo culture và invalidation khi publish. | Chạy kịch bản hai culture và hai trạng thái, đo lại sau khi editor publish. | Khách không thấy draft, hai culture không lẫn, cập nhật xuất hiện sau invalidation. |
| D42 | Ôn feature nội dung động | D41 | 90 | Khoanh vùng lỗi từ routing, query hoặc cache. | Sửa ca breadcrumb/culture sai, chạy lại ma trận listing/detail và quiz tuần. | M06 có kết quả public/editor, nêu rõ ca cần sandbox. |

## Tuần 7 · Page Builder và Form Builder

| Ngày | Chủ đề | Đầu vào | Phút | Sau buổi học có thể | Thực hành trong M07 | Cách đánh giá |
|---|---|---|---|---|---|---|
| D43 | Page Builder, editable area và widget zone | D42 | 120 | Vẽ quan hệ page, template, editable area, section, zone và widget. | Bật Page Builder trên trang lab theo tài liệu, chuẩn bị vùng đặt Hero và CTA. | Editor xác định được vùng có thể sửa; thiếu instance dùng sơ đồ có chú thích. |
| D44 | Custom widget qua Hero Banner | D43 | 120 | Đưa Hero từ properties tới HTML và editor UI. | Đăng ký Hero, view và thuộc tính tiêu đề/ảnh; lưu cấu hình ở trang lab. | Hai instance Hero giữ nội dung riêng và render được khi thiếu ảnh tùy chọn. |
| D45 | Widget properties, dialog và selectors | D44 | 120 | Chọn kiểu property cho link, ảnh và nhóm câu hỏi. | Dùng starter chung hoàn thành FAQ và CTA, kiểm tra cấu hình rỗng/URL hợp lệ. | FAQ hiển thị đúng thứ tự, CTA thiếu đích không tạo link hỏng. |
| D46 | Custom sections và bố cục | D45 | 120 | Thiết kế section hai cột và widget Image and Text. | Tạo zones, đặt widget hình/chữ và thử thứ tự hiển thị ở màn hình nhỏ. | Editor chuyển vị trí được trên lab, ảnh có alt và thứ tự đọc hợp lý. |
| D47 | Page Templates và Article Listing Widget | D46 | 120 | Tách cấu hình template khỏi dữ liệu truy vấn widget. | Dựng template Landing và Content, tái dùng ArticleService cho widget listing. | Trang chọn được template, giới hạn số bài có tác dụng và không hiển thị draft. |
| D48 | Form Builder và custom form component | D47 | 120 | Kiểm tra từ input tới submission của Contact Form. | Tạo form liên hệ, component nhập chủ đề, thử validation và debug một submission. | Form sai báo lỗi, form đúng lưu một submission trong lab, dùng dữ liệu giả. |
| D49 | Ôn Page Builder | D48 | 90 | Ráp một landing page bằng các component đã làm. | Dùng editor ghép 5 widget, section và template, review contact form và quiz tuần. | Đối chiếu M07 theo vai editor/visitor, ghi ca chưa thực hiện. |

## Tuần 8 · Phát triển, sửa lỗi và phát hành

| Ngày | Chủ đề | Đầu vào | Phút | Sau buổi học có thể | Thực hành trong M08 | Cách đánh giá |
|---|---|---|---|---|---|---|
| D50 | Đọc source và kiến trúc dự án | D49 | 120 | Tìm được điểm vào, cấu hình, generated code và extension points. | Trace một URL đến dữ liệu rồi tới Razor, lập bản đồ module và phụ thuộc. | Một người đọc lần theo được trace từ file/điểm vào nêu trong báo cáo. |
| D51 | Triển khai feature thực tế | D50 | 120 | Biến user story thành thay đổi xuyên từ model đến view. | Bổ sung lựa chọn category cho Article Listing Widget, tái dùng query tuần 6. | Đổi category làm đổi listing, giữ trống trả danh sách mặc định. |
| D52 | Sửa lỗi và refactor | D51 | 120 | Khoanh vùng, viết regression test rồi thay đổi code. | Chẩn đoán lỗi bài hiện tại lọt vào related list, đơn giản hóa mapper. | Test bắt được lỗi trước sửa và chạy xanh sau sửa, API của view không đổi. |
| D53 | Đo performance và cache | D52 | 120 | Chỉ ra chi phí lớn nhất bằng phép đo có thể lặp. | Đo số query/độ trễ cho cold/warm, kiểm tra invalidation sau thay đổi nội dung. | So trước/sau trên cùng seed, giữ đúng culture và published state. |
| D54 | Kentico CI, staging và deployment | D53 | 120 | Phân loại thay đổi code, object đồng bộ và content cần staging. | Lập thứ tự phát hành, backup và rollback; thử trên các instance lab phù hợp nếu có. | Runbook nêu nguồn/đích, cùng phiên bản, dữ liệu cần giữ và smoke tests. |
| D55 | Unit test, code review và bàn giao | D54 | 120 | Chạy hồi quy và ghi rõ feature còn thiếu bằng chứng. | Review source, cấu hình và checklist bàn giao. Trong 15 phút quiz, làm quiz D55 và quiz ôn tuần 8, mỗi quiz 5 câu ngắn. | Từ checkout sạch có thể lặp test; báo cáo tách pass/fail/chưa chạy. |
| D56 | Final assessment | D55 | 120 | Tự trace request, sửa lỗi, thêm test và lập kế hoạch chuyển môi trường. | Làm đề tích hợp từ M08, quiz tổng hợp và đối chiếu rubric trong Capstone. | Nộp patch, test, giải thích và runbook; ghi riêng kỹ năng CMS cần thực hành tiếp. |
