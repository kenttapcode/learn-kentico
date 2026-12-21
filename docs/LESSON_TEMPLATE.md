# Mẫu biên soạn bài học

Dùng cho mỗi ngày chính trong [curriculum](CURRICULUM.md). Tạo bản Markdown riêng, dùng metadata theo [schema](CONTENT_SCHEMA.md). Những hướng dẫn in nghiêng dưới đây dành cho tác giả. Xóa hướng dẫn sau khi điền nội dung thật. D09 minh họa mức cụ thể cần đạt trên bản học thử.

## 1. Tổng quan {#overview}

*Tên bài, độ khó, thời lượng, prerequisite có link, mục tiêu đo được và sản phẩm sau 120 phút.* Với D09, người học đã biết lambda và collection. Cuối buổi họ viết được truy vấn trả các bài đã đăng đúng thứ tự cho trang Article Listing. Ghi rõ cách kiểm tra bằng seed có cả draft, thay cho mục tiêu chung như “hiểu LINQ”.

Ở D09, dùng 10 phút ôn đầu buổi để mở starter, chạy lệnh và nhớ lại predicate ở D08. Hai bài tập còn lại dùng cùng starter.

Frontmatter tối thiểu cho D09 có thể chuyển trực tiếp từ object Lesson mẫu trong CONTENT_SCHEMA. Body sở hữu lời giảng và các directive. Structured data sở hữu câu hỏi, đáp án, bài tập và lời giải. ID mặt cắt đặt ngay trên heading để link/ghi chú sống qua lần sửa title.

## 2. Lý thuyết chi tiết {#theory}

*Bắt đầu bằng một vấn đề cụ thể, giải thích cơ chế qua dữ liệu, kết thúc bằng giới hạn áp dụng.* Ví dụ, nếu controller trộn lọc draft, sắp xếp và định dạng HTML trong cùng vòng lặp, thay đổi giao diện tác động cả quy tắc hiển thị. Cho người học lần theo một Article từ collection, qua predicate giữ bài public rồi tới phép chiếu chọn title. Giải thích mỗi bước làm thay đổi số phần tử hay hình dạng phần tử. Nêu trường hợp vòng lặp tường minh dễ đọc hơn một chuỗi query có side effect.

Với kiến trúc, thêm sơ đồ ngắn và lời đọc tuyến tính. Ví dụ ở D15, URL → endpoint → action → service → ViewModel → Razor → HTML. Nêu nơi đặt breakpoint và dữ liệu có thể quan sát ở đó. Không đưa kiến thức tuần sau như điều kiện để hoàn thành bài hiện tại.

## 3. Liên hệ với JavaScript, TypeScript hoặc React {#comparison}

*Chọn một phép so sánh có ích, chỉ ra một điểm chung và một khác biệt làm thay đổi code.* Với Array, `filter` và `map` tương ứng gần với ý định của `Where` và `Select`. Array methods tạo kết quả ngay ở từng lệnh, còn nhiều toán tử LINQ trên IEnumerable thực hiện khi duyệt. Cho người học dự đoán điều gì xảy ra nếu thay collection trước khi duyệt. Để phần expression tree, SQL provider và chi phí query cho D10 và D23. Nếu không có phép so sánh tự nhiên, dùng một câu hỏi chuyển tiếp từ kinh nghiệm web, chẳng hạn “Ai tạo HTML và lúc nào request kết thúc?”.

## 4. Ví dụ code {#examples}

*Ví dụ ngắn đầu tiên làm rõ một cơ chế. Ví dụ tiếp theo sử dụng Article của milestone hiện tại.* Đặt một câu hỏi để người học dự đoán, lần theo từng giá trị đầu vào, chỉ rõ file nào chỉ đọc và file nào cần sửa. Ghi filename, runtime, package, lệnh chạy, dữ liệu vào và nhãn **Kết quả mong đợi**. Dùng directive như `::sample{id="linq-article"}` để lấy code từ file mà test thực sự build. Phần giải thích phải chỉ ra dòng quyết định hành vi và điều thay đổi khi bỏ dòng đó. Nếu minh họa lỗi, ghi nhãn rõ, giải thích triệu chứng, rồi cho bản đúng.

Ví dụ walkthrough với input có ID 3 public, 2 draft, 1 public. `Where` loại 2; `OrderBy` đổi thứ tự thành 1, 3; `Select` chỉ còn ID cho listing. Output định trước là `1, 3`. Chỉ ghi “đã chạy” khi có môi trường và kết quả lệnh tương ứng. Nút copy chỉ sao chép source, không kèm số dòng hoặc output.

## 5. Ứng dụng vào Corporate Website CMS {#application}

*Gắn kiến thức hôm nay với một user story và một điểm nối cho ngày kế tiếp.* D09 bổ sung lựa chọn dữ liệu cho Listing trong M02, D10 thêm phân trang. Ghi loại repository đang dùng. Nếu đề cập truy vấn tương lai trên CMS, cho biết dữ liệu mẫu đang nằm trong bộ nhớ và tránh suy diễn về SQL/Kentico từ output local.

Với bài bị ảnh hưởng bởi version, đặt `::compatibility{id="page-read"}` tại điểm áp dụng hoặc mục tương đương. So sánh cả bốn track theo [kiến trúc kỹ thuật](TECHNICAL_ARCHITECTURE.md), ghi nguồn và điều chưa xác minh. Không dùng block Core cho tab MVC 5.

## 6. Thực hành {#exercises}

*Đưa 2–4 bài tập vào trình tự vừa sức. Có basic, bài áp dụng thực tế ở mức intermediate và challenge tùy chọn nếu còn phù hợp.* Mỗi bài phải có đề, input/output hoặc hành vi quan sát, starter khi cần, acceptance, hint, solution, explanation và common mistakes. Hai bài bắt buộc phải làm được trong ngân sách 55 phút. Hướng dẫn mở IDE, viết lời giải và thử trước khi mở accordion.

Ví dụ bài đầu D09 là lọc draft, có record hoàn chỉnh trong CONTENT_SCHEMA. Bài thứ hai đổi listing sang projection, yêu cầu kiểm tra cả danh sách rỗng và dữ liệu đầu vào không đổi. Dùng `::exercise{id="ex09-filter"}`. Quyền mở hint/lời giải không thay đổi completion hoặc điểm quiz.

Ghi kỹ năng cần dùng và liên kết tới mục đã dạy. Starter phải chỉ rõ file và phần được sửa. Kiểm từ đúng thư mục của ngày trong ZIP chung, với lời giải đóng. Nếu đề yêu cầu bảng, sơ đồ, transcript hay thay đổi nhiều file, đáp án phải cho đủ sản phẩm đó. Ngày ôn dùng dữ liệu khác ví dụ.

## 7. Quiz và phản hồi {#quiz}

*5–10 câu mỗi bài chính, chọn dạng phù hợp với kiến thức.* Luân phiên single, multi, true/false, predict output, identify bug, best implementation. Với D09 có thể hỏi toán tử lọc, kết quả projection, thứ tự, input rỗng và cách giữ thứ tự ổn định. Mỗi lựa chọn phải có lý do đúng/sai cụ thể. Sau submit hiển thị điểm, giải thích, câu sai và quyền retry. Dùng `::quiz{id="quiz09"}`, giữ đáp án trong registry.

## 8. Lỗi thường gặp và debugging {#debug}

| Triệu chứng | Nguyên nhân có thể | Cách kiểm tra | Cách sửa và phòng tránh |
|---|---|---|---|
| Draft xuất hiện trên listing | Chỉ gọi Select, thiếu predicate | Kiểm ID sau bước lọc trên seed có draft | Thêm Where và test seed hỗn hợp |
| Kỳ vọng thứ tự ID tăng nhưng nhận 3, 1 | Lọc không sắp xếp | Quan sát thứ tự trước/sau Where | Ghi yêu cầu thứ tự rõ ràng và test OrderBy trước paging |

*Mỗi bài cần lỗi sát nội dung và cách chẩn đoán có thể lặp.* Không tái sử dụng nguyên hai lỗi mẫu này cho chủ đề khác.

## 9. Tổng kết và nguồn {#summary}

*Chốt 3–5 ý, cheat sheet cú pháp ngắn, checklist hành vi tự kiểm, link chính thức đã đọc và bài tiếp theo.* Ở D09 người học cần tự viết predicate, dự đoán output và giải thích projection. Dùng [Microsoft Learn về query operators](https://learn.microsoft.com/en-us/dotnet/csharp/linq/standard-query-operators/) để đọc thêm. Bài phải tự giải thích được core concept ngay cả khi người học không mở link.

## Mẫu buổi ôn và final

Mở bằng một ticket chưa có hướng giải. Nêu thời lượng, artifact đầu vào, yêu cầu làm độc lập và bằng chứng cần nộp. Cho quiz tuần, hướng dẫn xem câu sai và đối chiếu checklist milestone trước khi mở lời giải tham chiếu. D55 dành phần quiz 15 phút cho 5 câu của bài và 5 câu ngắn ôn tuần 8. Hai quiz có ID và điểm riêng. Final sử dụng [rubric capstone](CAPSTONE_PROJECT.md). Không cộng buổi ôn vào 96 giờ học chính.

## Checklist review ngày

- [ ] Đầu vào đã dạy hoặc được giải thích tại chỗ. Hai bài bắt buộc nằm trong thời lượng.
- [ ] Sample có seed, lệnh, target framework, dependency, expected output và mức bằng chứng đúng.
- [ ] Exercise và quiz có ID hợp lệ, đủ lời giải và giải thích. Chọn sai vẫn nhận được phản hồi hữu ích.
- [ ] Mọi API Kentico có nguồn và đúng track/hotfix. Nêu rõ lab chưa chạy.
- [ ] Hoàn thành từ starter mà không nhìn solution. So sánh kết quả với acceptance.
- [ ] Kiểm anchor, tiêu đề, accessibility của sơ đồ, preview cả hai theme và bàn giao thay đổi milestone.
