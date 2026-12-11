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
    "Tạo schema và seed ở CorporateSqlLab.",
    "Dùng LEFT JOIN và COUNT theo ID để giữ nhóm rỗng."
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

## Cơ chế cần nắm {#theory}

Khóa chính xác định một hàng. Foreign key từ Article.CategoryId chỉ đến Category. INNER JOIN trả cặp khớp, LEFT JOIN giữ hàng bên trái và điền NULL cho cột bài nếu không có cặp phù hợp. GROUP BY gom các hàng theo category. COUNT(a.Id) bỏ NULL nên nhóm không có bài public được 0. Điều kiện Published nằm trong ON để category vẫn xuất hiện khi mọi bài của nó là draft.

## Liên hệ với React và TypeScript {#comparison}

Array.reduce có thể nhóm các article đã tải. SQL Server làm phép nhóm tại nguồn. Nếu tạo nhóm từ danh sách article, các category chưa có bài sẽ vắng trừ khi bắt đầu từ bảng Category.

## Chạy và lần theo ví dụ {#examples}

::sample{id="demo-d22"}

Mở m04/README.md trong ZIP. Tạo hai DB, dùng CorporateSqlLab chạy 01-schema-seed.sql rồi 02-counts.sql. Trong SSMS, chọn đúng database ở thanh công cụ. Chạy 03-editor-list.sql để nhìn cả draft ID 2 và category. Dùng cùng seed khi qua D23.

## Áp dụng vào Corporate Website {#application}

Article và Category ở D22 độc lập với schema do EF migration tạo. Cùng bộ seed giúp đối chiếu phân nhóm và public filter.

## Thực hành {#exercises}

Chạy truy vấn thực hành ở cửa sổ mới trên CorporateSqlLab. Giữ 02-counts.sql làm mốc và ghi output trước/sau.

Mở SSMS trên CorporateSqlLab mới, tạo dữ liệu theo m04/README.md. Đọc ba hàng của dbo.Articles trước khi viết JOIN. Với seed gốc, bảng đếm public là Web 2, CMS 0, News 0. Khi tính cả draft, chỉ CMS đổi thành 1.

::exercise{id="ex22-empty-group"}

::exercise{id="ex22-all-articles"}

## Kiểm tra kiến thức {#quiz}

::quiz{id="quiz22"}

## Debug và lỗi thường gặp {#debug}

Nếu News biến mất, xác nhận phía trái là Categories và Published nằm ở ON. Nếu CMS và News đều bằng 1, xem có dùng COUNT(*) hay không.

## Tổng kết và nguồn {#summary}

LEFT JOIN giữ category, COUNT(a.Id) đếm bài thật. Theo dõi trường hợp CMS có draft và News rỗng để kiểm hai lý do nhóm có zero.

[FROM and JOIN (T-SQL)](https://learn.microsoft.com/en-us/sql/t-sql/queries/from-transact-sql?view=sql-server-ver17)
