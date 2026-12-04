# M01 · Console Article Manager

Giải nén ZIP, mở terminal cạnh global.json. Chạy `dotnet run --project starter`. Kho trong RAM khởi động lại với ba article mỗi khi mở tiến trình mới. Gõ từng lệnh rồi nhấn Enter. Kết thúc bằng quit. Starter đã có domain và vòng đọc. Hãy hoàn thiện EditorCommands.cs. Chạy lại cùng transcript với `dotnet run --project solution` để đối chiếu.

| Lệnh | Phản hồi mong đợi |
|---|---|
| list | 1 Razor, 2 Preview, 3 Routing, mỗi dòng dạng ID \| Title |
| add x New | ID |
| add 4 Tin mới | ADDED |
| add 4 New | DUPLICATE |
| edit 4 | TITLE |
| edit 4 Tin đã sửa | UPDATED |
| find 4 | 4 \| Tin đã sửa |
| find 99 | MISSING |
| add 5 Home | ADDED |
| list | Năm bản ghi theo ID tăng dần |

Trong bản starter, list duyệt theo thứ tự seed và find trả COMMAND. Nộp transcript trước/sau khi sửa, chỉ ra nhánh xử lý ID thiếu và diễn giải vì sao title cũ còn nguyên khi edit thất bại.
