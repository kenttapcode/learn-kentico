---
{
  "id": "d22",
  "weekId": "w04",
  "day": 22,
  "kind": "lesson",
  "title": "SQL Server, SSMS, JOIN và GROUP BY",
  "minutes": 120,
  "level": "intermediate",
  "prereqIds": [
    "d21"
  ],
  "outcomes": [
    "Tạo bảng và dữ liệu mẫu trong CorporateSqlLab.",
    "Dùng LEFT JOIN và COUNT để vẫn thấy chuyên mục có số bài bằng 0."
  ],
  "tags": [
    "SQL Server",
    "JOIN",
    "GROUP BY"
  ],
  "sampleIds": [
    "demo-d22"
  ],
  "exerciseIds": [
    "ex22-empty-group",
    "ex22-all-articles"
  ],
  "quizId": "quiz22",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "FROM and JOIN (T-SQL)",
      "url": "https://learn.microsoft.com/en-us/sql/t-sql/queries/from-transact-sql?view=sql-server-ver17",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples",
    "files": [
      "data/create-lab-databases.sql",
      "m04/README.md",
      "m04/starter/README.md",
      "m04/sql/01-schema-seed.sql",
      "m04/sql/02-counts.sql",
      "m04/sql/03-editor-list.sql"
    ]
  }
}
---

## Mục tiêu buổi học {#overview}

Editor cần bảng đếm bài public theo chuyên mục, gồm cả mục chưa có bài.

Ôn [ngày 21](#/lesson/d21). Dành 10 phút ôn và chuẩn bị, 30 phút đọc và chạy ví dụ, 55 phút làm hai bài, 15 phút quiz và 10 phút rà lỗi.

## Vì sao vẫn hiện chuyên mục có 0 bài? {#theory}

Ta muốn ba dòng kết quả dù chỉ Web có bài đã đăng. Hãy lấy ba tên Web, CMS, News làm điểm xuất phát. Với từng tên, nối các bài đã đăng rồi đếm mã bài tìm được. Nếu bắt đầu từ các bài đã đăng thì ngay từ đầu ta đã mất hai tên CMS và News.

Trong bảng chuyên mục, `Id` nhận diện duy nhất một hàng, gọi là **khóa chính**. Trên mỗi bài, `CategoryId` chỉ tới mã chuyên mục của bài đó, gọi là **khóa ngoại**. Phép nối `JOIN` dùng hai cột này để ghép bài với chuyên mục.

`INNER JOIN` chỉ giữ các cặp khớp. `LEFT JOIN` giữ cả chuyên mục ở bảng bên trái khi không tìm thấy bài. Lúc ấy cột `a.Id` ở bên bài viết nhận `NULL`. Đặt điều kiện đã đăng trong `ON` để chỉ ghép bài phù hợp. Cuối cùng `GROUP BY` gom theo chuyên mục và `COUNT(a.Id)` chỉ đếm các mã khác `NULL`.

## Liên hệ với React và TypeScript {#comparison}

Array.reduce có thể nhóm các article đã tải. SQL Server làm phép nhóm tại nguồn. Nếu tạo nhóm từ danh sách article, các category chưa có bài sẽ vắng trừ khi bắt đầu từ bảng Category.

## Chạy và lần theo ví dụ {#examples}

Mở `m04/README.md` trong `d22`. Làm theo hướng dẫn tạo hai cơ sở dữ liệu thử và đặt biến `$labServer`. Chọn `CorporateSqlLab`, chạy `01-schema-seed.sql` trước khi chạy `02-counts.sql`.

::sample{id="demo-d22"}

Trong SSMS, chọn đúng database ở thanh công cụ. Chạy 03-editor-list.sql để nhìn cả draft ID 2 và category. Dùng cùng seed khi qua D23.

## Áp dụng vào Corporate Website {#application}

Đọc kết quả `03-editor-list.sql` theo từng nhóm. Web có bài 1 và 3 đã đăng. CMS có bài 2 nhưng đó là bản nháp. News chưa có bài nào. Đây là hai lý do khác nhau cùng cho số đếm 0.

Hãy che cột số đếm đi và thử dự đoán. Nếu bỏ điều kiện `a.Published = 1`, chỉ CMS tăng từ 0 lên 1. Nếu News cũng tăng lên 1, kiểm tra xem bạn có dùng `COUNT(*)` để đếm cả dòng trống do `LEFT JOIN` tạo ra hay không.

## Thực hành {#exercises}

Ngày 22 chỉ cần các script SQL. Mở cửa sổ truy vấn mới trong SQL Server Management Studio (SSMS) và chọn `CorporateSqlLab`. Chạy `SELECT DB_NAME();` để xác nhận tên. Xem ba bài bằng `SELECT Id, Title, Published, CategoryId FROM dbo.Articles ORDER BY Id;`. Giữ nguyên `02-counts.sql` để đối chiếu. Ngày 23 dùng cơ sở dữ liệu riêng `CorporateMvcLab`.

::exercise{id="ex22-empty-group"}

::exercise{id="ex22-all-articles"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz22"}

## Debug và lỗi thường gặp {#debug}

Nếu News biến mất, xác nhận phía trái là Categories và Published nằm ở ON. Nếu CMS và News đều bằng 1, xem có dùng COUNT(*) hay không.

## Tổng kết và nguồn {#summary}

LEFT JOIN giữ category, COUNT(a.Id) đếm bài thật. Theo dõi trường hợp CMS có draft và News rỗng để kiểm hai lý do nhóm có zero.

[FROM and JOIN (T-SQL)](https://learn.microsoft.com/en-us/sql/t-sql/queries/from-transact-sql?view=sql-server-ver17)
