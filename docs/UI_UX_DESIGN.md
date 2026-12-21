# Thiết kế trải nghiệm học

## Hành trình mặc định

Lần đầu vào Dashboard thấy mục tiêu 8 tuần, thời lượng, track chính và ngày hết hỗ trợ Xperience 13. Nút bắt đầu trỏ tới bài đầu tiên có payload. Người mới bắt đầu ở buổi nhập môn C# đầu tiên. Sau một phiên, “Học tiếp” mở đúng bài và heading đã lưu. Người học có thể bỏ qua prerequisite gợi ý, chuyển tuần hoặc làm lại bài. Sửa note và nộp quiz không đánh dấu đã học xong. Người học chủ động đánh dấu hoàn thành hoặc mở lại. Sau khi đánh dấu, đề xuất ngày tiếp theo và vẫn giữ quyền xem lại.

Người học tải và giải nén ZIP một lần từ Lộ trình, Bài học hoặc Dự án. Đầu mỗi bài ghi thư mục cần mở. Các ví dụ hiển thị đường dẫn trong ZIP, lệnh hoặc yêu cầu HTTP và kết quả. Ghi chú và nút hoàn thành nằm ở cuối bài.

## Khung giao diện

```text
Desktop
┌ Tìm trong khóa học                   Tiến độ    Giao diện ┐
│ Chương trình      Tuần 2 / Ngày 9              Trong bài │
│ ▾ Tuần 2          LINQ trên collection         Tổng quan │
│   Ngày 8 ✓        120 phút · cơ bản            Ví dụ     │
│   Ngày 9 ●        Nội dung 70–80 ký tự/dòng     Bài tập   │
│   Ngày 10 ○       [Sao chép code]               Quiz      │
│ [Thu gọn]         [Ghi chú] [Đánh dấu hoàn thành]         │
└───────────────────────────────────────────────────────────┘
Mobile
[Menu]  [Tìm kiếm]  [Tiến độ]  [Theme]
Tuần 2 / Ngày 9 · LINQ trên collection
[Mục lục bài] [Đánh dấu để đọc lại]
Nội dung, code tự xuống dòng, bài tập, quiz
[Ghi chú] [Đánh dấu hoàn thành]
[Trước]                     [Tiếp]
```

Trên màn hình từ 1200px dùng ba cột, từ 768–1199px đưa TOC vào nút mở, dưới 768px chuyển sidebar sang drawer. Kiểm cả 320px và khi zoom 200%. Body khoảng 1rem, line-height 1.6, cột đọc tối đa 76ch. Dùng font hệ thống và monospace cho code. Nội dung dài luôn cuộn theo trang. Chỉ TOC desktop và header cần sticky; dùng scroll margin để heading không bị che.

## Đặc tả từng màn hình

| Màn hình và wireframe chữ | Đọc dữ liệu / hành động chính | Trạng thái cần thiết kế |
|---|---|---|
| Dashboard · Học tiếp → thống kê → 8 tuần → ôn lại | Tổng tiến độ theo 56 ngày, hiển thị thêm bài chính /48 và buổi đánh giá /8. Mỗi tuần /7. Điểm trung bình là trung bình % của lần gần nhất của mỗi quiz đã nộp. Nhãn “Thời gian hoạt động trên website” dùng tổng activeSeconds. Thời gian thực hành ở IDE chỉ xuất hiện trong dự toán thời lượng bài. | Khởi đầu 0 phút, điểm “Chưa làm quiz”. Gợi ý ôn những bài có câu sai ở lần gần nhất, sau đó các bài đánh bookmark. |
| Roadmap · tuần → outcome → danh sách ngày | Hiện 3 trạng thái có chữ. Mỗi bài đã biên soạn có prerequisite, thời lượng và outcome. Mọi ngày đã biên soạn đều mở được. | Bản phát hành đầy đủ không có bài placeholder. Trong preview chỉ hiển thị nhãn dự kiến cho ngày chưa biên soạn, không giả lập trang bài. |
| Lesson · breadcrumb → mục tiêu → 9 mục → trước/sau | Sidebar toàn chương trình. TOC và link kết quả tìm kiếm nhảy đúng heading. Code có filename, highlight và copy, nguồn và mức kiểm chứng nằm cạnh sample. Bookmark, note, complete và resume có phản hồi. | Mạng lỗi có Retry. Bài đầu/cuối không có link đi ra ngoài khoảng. Mất section đã lưu thì mở đầu bài. Trước/sau duyệt theo ngày có payload. Với pilot chỉ có D09, hiển thị đường về Roadmap. |
| Exercise Center · bộ lọc → kết quả → đề → vùng code/notes | Lọc theo tuần, chủ đề, độ khó, trạng thái bằng AND. Mỗi kết quả có link về ngữ cảnh và cùng hint/solution như Lesson. Cho tự đánh dấu hoàn thành. | Không kết quả có nút xóa bộ lọc. Lời giải đóng mặc định. Editor chỉ lưu text, có hướng dẫn chạy ở IDE. |
| Quiz Center · phạm vi → làm bài → điểm → xem lại/lịch sử | Chọn lesson/week/final. Radio cho single và checkbox cho multi. Ghi điểm sau submit, hiển thị lựa chọn của người học, đáp án, giải thích từng option và retry mới. | Báo câu chưa trả lời trước submit và focus tới câu đầu còn thiếu. Xem attempt cũ theo revision lúc nộp. Quiz tuần 8 mở từ D55, final có mục riêng tại D56. Khi thiết bị thiếu bản đề cũ, giữ điểm và hiện nhãn thiếu phiên bản. |
| Project Workspace · milestone → user stories → hướng dẫn → checklist → reference | Hiện starter, source theo tuần, AC và bằng chứng lab. Từng check lưu riêng, link tới bài liên quan. | Tách “đã tự làm” khỏi “chưa nghiệm thu trên CMS”. Reference mở theo yêu cầu. |
| Knowledge Base · mục lục → thuật ngữ/cheat sheet → bài liên quan | Có nhóm glossary, 5 cheat sheet, common errors và so sánh bốn version. Mỗi mục có anchor, link dẫn lại bài. | Nếu chưa có xác minh API, ghi “Chưa xác minh” cùng nguồn cần bổ sung. |
| Search · input → nhóm kết quả → đoạn khớp → mở section | Hỗ trợ phím / khi focus ở ngoài input. Kết quả thể hiện loại nội dung, tuần/ngày, tiêu đề và trích đoạn. | Query rỗng có ví dụ; đang tải index có trạng thái; không kết quả có gợi ý gỡ dấu/lọc. |
| Backup · xuất → chọn file → preview → xác nhận/hủy | Preview course, version, số mục theo loại và tác động thay thế. Cho xuất bản hiện tại trước import. | File hỏng/khác course/version tương lai báo lỗi ngay tại control. Hủy giữ nguyên dữ liệu, lỗi ghi có cách export an toàn. |

## Quy ước tương tác

- Dùng landmark header/nav/main/aside, một H1 cho mỗi trang, H2/H3 theo thứ bậc, skip link vào nội dung. Sau chuyển route đưa focus tới H1. Với deep link đến mục, chuyển focus tới heading tương ứng.
- Drawer/dialog có accessible name, giữ focus khi mở, Escape để đóng, trả focus về nút gọi. Accordion dùng button có expanded/controls hoặc details/summary native. TOC nêu mục đang đọc bằng chữ/aria-current.
- Theme mặc định theo hệ thống, người học có thể chọn sáng hoặc tối và lưu preference. Dùng token riêng cho nền, bề mặt, chữ, đường viền, trạng thái và focus. Kiểm tương phản chữ thường tối thiểu 4.5:1 và chỉ báo focus rõ trong cả hai theme.
- Callout Note, Tip, Warning, Important và Real-world Application có nhãn bằng chữ, icon mang tính bổ trợ. Trạng thái đúng/sai luôn kèm diễn giải. Copy thành công báo qua vùng live polite; nếu clipboard lỗi cho chọn code thủ công.
- Note lưu tự động sau khi ngừng nhập và khi rời mục. Hiển thị “Đã lưu”, “Đang lưu” hoặc “Chưa lưu trên thiết bị”. Thông báo quota không che mất nút export. Tránh animation trang trí, tôn trọng reduced motion.
- Nghiệm thu với mouse, bàn phím và ít nhất một lượt đọc screen reader qua navigation, quiz và kết quả. Kiểm trên cả theme, độ rộng hẹp và desktop theo [ma trận test](TESTING_STRATEGY.md).

Nhập môn C# xuất hiện trước tuần 1 trong lộ trình và mục lục. Trang đầu mở nhập môn khi chưa có vị trí học, hoặc mở lại đúng bài và mục đang học. Dashboard tính số buổi nhập môn riêng trên 4 và ngày chuyên môn trên 56.
