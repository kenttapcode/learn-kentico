# M08 · Feature, hồi quy và phát hành

M08 dùng M07 Web/Builder và cùng seed M05–M06. Trong thư mục của ngày học, cạnh global.json, chạy `dotnet run --project m08/solution/Site -- --urls http://127.0.0.1:5169`. Khi chạy repo thêm samples/ trước đường dẫn. Mở /vi-VN/landing, /vi-VN/landing?category=cms, /vi-VN/landing?category=web và /en-US/landing. Bộ lọc phía fixture minh họa dữ liệu mà một property widget sẽ mang. Trong BuilderBridge, ArticlesProperties có category selector từ hai mã lab.

D52 chạy `dotnet test m06/solution/Checks --filter ListingHasStablePagesRelatedAndEmptyResults` trên bản sao làm việc. Bỏ predicate loại ID hiện tại tại RelatedAsync, chạy lại và quan sát danh sách sai. Khôi phục predicate, bộ test phải đạt. View vẫn nhận IReadOnlyList<ListingItem>.

D53 chạy `dotnet run --project m08/solution/Bench`. Cùng seed, category trống, page size 2, culture vi-VN và scope Published. M07 đọc nguồn 2 lần ở cold và 1 lần ở warm. M08 đọc 1 lần ở cold và 0 ở warm. Hai lần đều có ID 7,1. Stopwatch in thời gian minh họa cho tiến trình hiện tại. Số đếm là lượt gọi fixture source. Đo SQL và invalidation do Kentico cần sandbox.

D54–D56 dùng [runbook](RUNBOOK.md) và [ticket đánh giá](starter/ASSESSMENT.md). Hai quiz D55 dùng ID khác nhau để giữ điểm bài và điểm ôn tuần riêng.

Từ repo, chạy `npm run build` rồi `npm run test:builder`. Test giải nén ZIP, build KenticoBridge, kiểm form/widget/asset qua loopback, tạo bài kiểm đỏ/xanh trong thư mục tạm và publish artifact fixture.
