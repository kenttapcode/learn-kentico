# Kiến trúc nền tảng và môi trường lab

## Quyết định về frontend

| Phương án | Chi phí biên soạn, bảo trì | Trải nghiệm khi khóa học lớn dần |
|---|---|---|
| Một HTML | Khởi đầu nhanh, sửa bài hoặc review diff phải thao tác chung một tệp | Payload đầu chứa nhiều nội dung không đọc, khó dùng lại quiz/ghi chú |
| HTML/CSS/JS + JSON/Markdown | Tách được bài, ít công cụ | Nhóm phát triển tự quản lý render, routing, trạng thái và validation |
| Vite + Vanilla TypeScript | Module, typecheck và build rõ | Hợp trình đọc gọn, chi phí tăng khi thêm nhiều view dùng chung trạng thái |
| **React + Vite + TypeScript + Markdown** | Compiler nội dung và UI tách biệt, phù hợp kinh nghiệm React của người dùng | Cùng component và ID phục vụ lesson, center, search và dashboard. Chọn phương án này. |

Dùng React Router với hash routing, CSS variables cho theme, Zod cho schema, remark/remark-directive cho Markdown và Shiki ở bước build để tô màu code. Sinh cây nội dung tuần tự hóa được với tập node cho phép; renderer React chỉ nhận node đã kiểm tra. Tắt raw HTML, JSX và thực thi script từ nội dung. Dùng Vitest, React Testing Library và Playwright. Khóa các phiên bản tương thích trong lockfile sau smoke build ở P2.

## Luồng build và runtime

```text
content/ + samples/ được phép công bố
          → parse frontmatter/JSON → validate schema và quan hệ
          → phân giải directive, snippet, heading, highlight
          → manifest + payload từng ngày + danh mục hoạt động + search index
          → Vite build → dist/ → HTTP local / GitHub Pages / Vercel

Hash route → manifest → tải payload hoặc activity theo ID → component
Hành động người học → progress service → memory + LocalStorage → Dashboard
Export/import ↔ kiểm schema và migration ↔ progress service
```

Nguồn dự kiến gồm `content/course.json`, `content/week-01/week.json`, `content/week-01/day-01.md` đến tuần 8, cùng `content/{exercises,quizzes,projects,glossary,cheat-sheets,compatibility,samples}/`. Mã thực hành ở `samples/m01/` đến `samples/m08/`, dữ liệu dùng chung ở `samples/data/`. Chỉ copy các tệp starter/lời giải nằm trong danh sách cho phép vào artifact. Dùng thư mục sinh riêng của compiler, làm sạch output của build trước và tránh commit bản trùng với source.

| Thành phần | Trách nhiệm và ranh giới |
|---|---|
| `scripts/content/` | Parse, kiểm graph, xuất JSON. Lỗi phải có file, ID, field. Hai build cùng nguồn cho cùng thứ tự và heading ID. |
| `src/services/content/` | Nạp manifest rồi payload cần đọc, phân biệt đang tải, thiếu ID và lỗi tải lại. Không đọc filesystem từ browser. |
| `src/features/` | Scoring, backup, search và bộ lọc là hàm có thể test riêng. Lesson/center lấy activity từ cùng registry. |
| `src/services/progress/` | API đọc snapshot, subscribe, cập nhật, export, validate/preview/import. Tách adapter storage để test lỗi. |
| `src/pages/`, `src/layouts/`, `src/components/` | Chọn dữ liệu, render và nhận input. Tách giao diện đọc bài khỏi đường dẫn vật lý của Markdown. |
| `src/styles/`, `tests/` | Token hai theme, typography và focus. Unit/component/E2E có fixture tách khỏi content phát hành. |

Các route chính là `#/`, `#/roadmap`, `#/lesson/d09`, `#/exercises`, `#/quizzes`, `#/projects/m02`, `#/knowledge` và `#/search?q=linq`. Link đến mục trong bài dùng `#/lesson/d09?section=examples` để tránh hai fragment. Khôi phục vị trí sau khi payload render. Ưu tiên section trong URL, rồi đến vị trí đã lưu, cuối cùng là đầu bài. Lỗi ID hiển thị link về Roadmap.

**Search.** Build một record cho từng section, bài tập hoặc mục glossary gồm title, text, code identifiers, type và route đích. Tạo thêm trường để tìm tiếng Việt bằng chuẩn hóa Unicode, bỏ dấu và đổi đ/Đ thành d/D. Bảo toàn tên API gốc trong phần hiển thị. Ưu tiên match định danh nguyên và title trước heading rồi mới đến body. Load index khi mở tìm kiếm. Không lập chỉ mục personal notes, code cá nhân hay lời giải đang ẩn. Kiểm với `phan trang`, `phân trang` và `IPageRetriever`.

**Progress.** Dùng một khóa `kentico-learning:corporate-mvc` cho snapshot có schemaVersion. Bộ nhớ là trạng thái hiện tại. Ghi sau thay đổi, debounce note/scroll, flush khi blur hoặc ẩn tab. Nếu quota/chính sách browser chặn ghi, giữ snapshot trong RAM, báo “Chưa lưu trên thiết bị” và cho export. Dashboard ghi rõ “Thời gian hoạt động trên website” để người học phân biệt số đo này với thời lượng thực hành trong IDE. Timer cộng delta trong lúc tab hiển thị và có input trong 5 phút gần nhất; chỉ tab bài học đang focus ghi thời gian để tránh đếm đôi. Tải lại, sleep và chuyển tab không được cộng khoảng thời gian vắng. Chi tiết import ở [schema](CONTENT_SCHEMA.md).

**Hosting.** Dùng base tương đối cho asset, URL tệp sinh được phân giải theo base của app. Dev qua HTTP local; không cam kết chạy qua file URL. `npm run build` phải sinh dist độc lập, `npm run preview` kiểm thử local. Với GitHub Pages test cả prefix repository. Vercel phục vụ cùng artifact. Thư mục docs, SDK, database và CMS admin không đi vào dist. [Vite static deployment](https://vite.dev/guide/static-deploy.html).

## Môi trường học .NET và Kentico

Lab đầu dùng net10.0, pin SDK bằng global.json và NuGet qua cấu hình dự án. M03 tái sử dụng domain/service trong ASP.NET Core MVC. M04 dùng `CorporateSqlLab` cho SQL viết tay ở D22 và `CorporateMvcLab` cho EF Core ở D23. Cả hai dùng cùng dữ liệu mẫu. Migration đầu tiên tạo schema trên `CorporateMvcLab` trống. M05 thêm adapter đọc page qua Kentico; giữ nguyên contract trả dữ liệu domain/ViewModel. Không áp dụng EF migration vào database của CMS.

| Track | Dấu hiệu nhận diện | Ví dụ cần tách riêng |
|---|---|---|
| K12 MVC | MVC 5, System.Web.Mvc, gói Kentico.AspNet.Mvc. Ghi SP/hotfix cụ thể. | RouteConfig và tích hợp MVC trên .NET Framework. [Tổng quan K12 SP](https://docs.kentico.com/k12sp/developing-websites/mvc-development-overview), [package K12](https://docs.kentico.com/k12sp/developing-websites/starting-with-mvc-development/installing-kentico-integration-packages). |
| KX13 MVC 5 | System.Web.Mvc, Kentico.Xperience.AspNet.Mvc5 đồng phiên bản CMS. | Cấu hình web.config và đăng ký routing theo tab MVC 5. [Package](https://docs.kentico.com/13/developing-websites/starting-with-mvc-development/installing-xperience-integration-packages), [khởi tạo MVC 5](https://docs.kentico.com/13/developing-websites/starting-with-mvc-development). |
| **KX13 Core** | Live site ASP.NET Core, Kentico.Xperience.AspNetCore.WebApp. Administration Web Forms và live site dùng chung DB. | Ví dụ chính dùng DI, controller, Razor, IPageRetriever. Service này sử dụng page query, áp dụng context site/culture và phiên bản nội dung. [Kiến trúc Core](https://docs.kentico.com/13/developing-websites/developing-xperience-applications-using-asp-net-core), [page retrieval](https://docs.kentico.com/13/custom-development/working-with-pages-in-the-api). |
| Xperience by Kentico | Content types, website channels và Content item query/ContentRetriever. | Tách ví dụ chuyển đổi page context và retrieval vào panel riêng. Kiểm phiên bản hỗ trợ của API trên sample. [Content API](https://docs.kentico.com/documentation/developers-and-admins/api/content-item-api), [hướng dẫn chuyển đổi](https://docs.kentico.com/modules/upgrade-overview/adjust-your-code-and-adapt). |

**Mốc hỗ trợ.** Xperience 13 hết hỗ trợ ngày 31/12/2026. Hiển thị mốc này trên trang giới thiệu chương trình ở Dashboard, kèm link release notes. Ghi nhận track và hotfix dự án thực khi có thông tin. Với net10.0, baseline tối thiểu là Refresh 14 (13.0.197). Pin đúng hotfix thực dùng ở admin, database và package live site trước khi xác nhận runtime. Framework của admin có yêu cầu riêng. [Release notes](https://docs.kentico.com/13/release-notes-xperience-13), [system requirements](https://docs.kentico.com/13/installation/system-requirements).

Với bài có khác biệt, lập bảng từng track cho cùng một thao tác, ghi API, cách triển khai và bằng chứng chính thức. “Chưa xác minh” khác với “không hỗ trợ”. Chỉ dùng nhãn deprecated khi có công bố rõ. Chưa có sandbox thì chạy test trên dữ liệu mẫu và đánh dấu phần CMS còn mở. Nguồn .NET cơ sở gồm [LINQ và query providers](https://learn.microsoft.com/en-us/dotnet/csharp/linq/standard-query-operators/) và [ASP.NET Core MVC](https://learn.microsoft.com/en-us/aspnet/core/mvc/overview?view=aspnetcore-10.0).

## Playground và triển khai lab

Copy + chạy starter trong IDE/.NET CLI là đường mặc định. External playground chỉ liên kết cho C# độc lập đã kiểm phiên bản, không tự gửi code cá nhân. WebAssembly cần tải runtime và vẫn thiếu ASP.NET host, SQL Server và CMS nên hoãn. UI hiển thị “Kết quả mong đợi” cho output biên soạn. Không có nút giả lập chạy. Hướng dẫn lab chỉ dùng dữ liệu giả, secret qua cấu hình local.

Phân biệt ba luồng ở D54. Pipeline thông thường build/test/deploy code. Kentico CI serialize các object được hỗ trợ để phối hợp giữa môi trường phát triển. Content staging chuyển thay đổi page/object giữa instance cùng phiên bản. Diễn tập restore trên lab có backup vì object thiếu khỏi CI repository có thể bị xóa khi restore. [Cấu trúc CI repository](https://docs.kentico.com/13/developing-websites/setting-up-continuous-integration/continuous-integration-repository-structure), [restore CI](https://docs.kentico.com/13/developing-websites/setting-up-continuous-integration/restoring-continuous-integration-files-to-the-database), [staging](https://docs.kentico.com/13/deploying-websites/content-staging).
