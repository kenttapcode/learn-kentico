# Hợp đồng dữ liệu v1

ID là định danh cố định, dùng chữ thường, số và dấu gạch ngang. Giữ ID khi sửa title hoặc di chuyển file. Mọi quan hệ giữa entity dùng ID, không dùng chỉ số mảng. Dùng TypeScript strict từ Zod và kiểm quan hệ sau khi parse. Trong đặc tả dưới đây, dấu `?` chỉ trường có thể vắng.

## Entity sở hữu dữ liệu nào

```ts
type Id = string
type Track = 'k12-mvc5' | 'kx13-mvc5' | 'kx13-core' | 'xbyk'
type Level = 'basic' | 'intermediate' | 'advanced'
type Status = 'not-started' | 'in-progress' | 'completed'
type Source = { title: string, url: string, checkedOn: string }
type Course = { id: Id, contentVersion: string, language: 'vi',
  title: string, defaultTrack: Track, outcomes: string[], weekIds: Id[] }
type Week = { id: Id, number: number, title: string, outcomes: string[],
  dayIds: Id[], assessmentId: Id, milestoneId: Id, plannedTitles?: Record<Id,string> }
type Lesson = { id: Id, weekId: Id, day: number, kind: 'lesson'|'review'|'final',
  title: string, minutes: number, level: Level, prereqIds: Id[], outcomes: string[],
  tags: string[], sampleIds: Id[], exerciseIds: Id[], quizId: Id,
  compatibilityIds: Id[], sources: Source[], extraQuizIds?: Id[],
  lab?: {directory: string, files: string[]} }
type Exercise = { id: Id, lessonId: Id, title: string, level: Level, optional: boolean,
  prompt: string, input?: string, expected?: string, starterSampleId?: Id,
  acceptance: string[], hint: string, solution: string, explanation: string,
  commonMistakes: string[] }
type Quiz = { id: Id, ownerDayId: Id, scope: 'lesson'|'week'|'final',
  title: string, revision: number, questionIds: Id[] }
type QuizQuestion = { id: Id, kind: 'single'|'multi'|'boolean'|'output'|'bug'|'best',
  prompt: string, code?: string, choices: { id: Id, text: string, why: string }[],
  correctIds: Id[], explanation: string }
type ProjectMilestone = { id: Id, weekId: Id, previousId?: Id, title: string,
  requirements: string[], stories: string[], tasks: string[], starter: string,
  guide: string[], checklist: {id: Id, criterion: string, lessonId?: Id, source?: string}[],
  referenceSolution: string, evidence: string[] }
type Knowledge = { id: Id, title: string, body: string, sourceUrl?: string,
  checkedOn?: string, points?: string[], sampleId?: Id, compatibilityIds?: Id[],
  lessonLinks?: {lessonId: Id, sectionId: Id, label: string}[] }
type VersionCompatibility = { id: Id, topic: string, variants: {
  track: Track, runtime: string, package?: string, versionRange?: string,
  support: 'supported'|'deprecated'|'unavailable'|'unverified',
  implementation: string, replacement?: string, sources: Source[],
  checks: Evidence[]
}[] }
type Evidence = { kind: 'docs'|'build'|'instance', status: 'pass'|'fail'|'not-run',
  date?: string, target?: string, detail: string }
type Attempt = { id: Id, quizId: Id, revision: number, submittedAt: string,
  answers: {questionId: Id, selectedIds: Id[], correct: boolean}[],
  earned: number, total: number }
type UserProgress = { schemaVersion: 1, courseId: Id, contentVersion: string,
  current?: {lessonId: Id, sectionId?: Id, offsetPx: number},
  lessons: Record<Id,Status>, exercises: Record<Id,{status: Status, note: string, code: string}>,
  attempts: Attempt[], bookmarks: Id[], notes: Record<Id,string>,
  activeSeconds: Record<Id,number>, milestoneChecks: Record<Id,Id[]>,
  preferences: {theme:'system'|'light'|'dark', sidebarCollapsed:boolean} }
```

Lesson là frontmatter. Phần body Markdown theo ngay sau frontmatter. Fenced code hoặc directive có khả năng tham chiếu sample. Registry sample gồm ID, path, region tùy chọn, ngôn ngữ, runtime/TFM, dependencies và version, lệnh chạy, expected output/hành vi và evidence. Ví dụ CMS phải có track, hotfix thực hoặc điều kiện tương thích đã chứng minh, nguồn và trạng thái runtime. Fixture có ID riêng, lưu ngoài corpus phát hành.

Với bài có starter .NET tải được, `lab.directory` là thư mục dưới `samples/`, còn `files` là danh sách đường dẫn tương đối được phép đóng gói. Build xuất một tệp `content/labs/kentico-labs.zip`. Mỗi thư mục `<lessonId>/` có `global.json`, các tệp đã khai báo và phần thực hành phát sinh nếu có. `README.md` ở gốc ZIP liệt kê các bài. Đường dẫn khi chạy lệnh tính từ thư mục của bài.

Project Workspace lấy thứ tự milestone và bài đánh giá từ lịch tuần. Starter và reference solution dùng thư mục của ngày đánh giá trong ZIP chung. Trong checklist, `lessonId` trỏ tới bài đã biên soạn thuộc cùng milestone. `source` trỏ tới tệp tính từ gốc repo và phải có trong danh sách cho phép của chính ngày đánh giá.

Kho kiến thức lấy nhóm từ thư mục `glossary`, `cheat-sheets`, `common-errors` hoặc `version-guides`. Mỗi `lessonLinks` trỏ đến heading đã tồn tại. `sampleId` dùng chung snippet với một bài được liên kết. `compatibilityIds` lấy bảng track và bằng chứng từ registry hiện có. URL theo ID giữ dạng `#/knowledge?id=<id>`.

## Ví dụ dữ liệu

Các object dưới đây là ví dụ record độc lập cho thiết kế. Các ID tham chiếu được phân giải khi ghép đủ corpus. Ví dụ progress rỗng là một backup v1 hoàn chỉnh. Ví dụ bài LINQ dùng hai exercise và một quiz. Mỗi question giải thích cả đáp án sai.

```json
{
  "id":"d09","weekId":"w02","day":9,"kind":"lesson","title":"LINQ trên collection",
  "minutes":120,"level":"basic","prereqIds":["d08"],"outcomes":["Lọc và chiếu tiêu đề Article"],
  "tags":["linq","article"],"sampleIds":["linq-article"],"exerciseIds":["ex09-filter","ex09-project"],
  "quizId":"quiz09","compatibilityIds":[],
  "sources":[{"title":"Standard query operators","url":"https://learn.microsoft.com/en-us/dotnet/csharp/linq/standard-query-operators/","checkedOn":"2026-12-04"}]
}
```

```json
{
  "id":"ex09-filter","lessonId":"d09","level":"basic","title":"Lọc bài được phép hiển thị","optional":false,
  "prompt":"Từ collection Article trong starter, trả về ID của các bài đã publish theo ID tăng dần.",
  "input":"3:public, 2:draft, 1:public","expected":"1, 3","starterSampleId":"linq-article",
  "acceptance":["Loại ID 2","Thứ tự kết quả là 1, 3","Collection đầu vào giữ nguyên"],
  "hint":"Tách điều kiện lọc khỏi phép sắp xếp.",
  "solution":"articles.Where(a => a.Published).OrderBy(a => a.Id).Select(a => a.Id).ToList()",
  "explanation":"Where giữ bài public, OrderBy xác định thứ tự và Select chỉ lấy ID.",
  "commonMistakes":["Chỉ gọi Select nên bản draft vẫn xuất hiện."]
}
```

```json
{
  "id":"q09-filter","kind":"single","prompt":"Toán tử nào giữ lại phần tử thỏa điều kiện?",
  "choices":[{"id":"where","text":"Where","why":"Predicate quyết định phần tử nào được giữ."},
             {"id":"select","text":"Select","why":"Phép chiếu thay hình dạng của phần tử."}],
  "correctIds":["where"],"explanation":"Dùng Where trước khi chiếu để loại draft."
}
```

```json
{
  "schemaVersion":1,"courseId":"corporate-mvc","contentVersion":"1.0.0",
  "lessons":{},"exercises":{},"attempts":[],"bookmarks":[],"notes":{},
  "activeSeconds":{},"milestoneChecks":{},"preferences":{"theme":"system","sidebarCollapsed":false}
}
```

Ví dụ các record điều phối và đối chiếu, trình bày dưới dạng object TypeScript để dùng lại mảng ID.

```ts
const course: Course = {id:'corporate-mvc',contentVersion:'1.0.0',language:'vi',
  title:'Kentico MVC',defaultTrack:'kx13-core',outcomes:['Đưa Article từ CMS tới Razor'],
  weekIds:['w01','w02','w03','w04','w05','w06','w07','w08']}
const week: Week = {id:'w02',number:2,title:'Service truy vấn',outcomes:['Thay nguồn dữ liệu qua DI'],
  dayIds:['d08','d09','d10','d11','d12','d13','d14'],assessmentId:'d14',milestoneId:'m02'}
const quiz: Quiz = {id:'quiz09',ownerDayId:'d09',scope:'lesson',title:'Đọc truy vấn LINQ',
  revision:1,questionIds:['q09-filter','q09-project','q09-sort','q09-empty','q09-order']}
const milestone: ProjectMilestone = {id:'m02',weekId:'w02',previousId:'m01',title:'ArticleService',
  requirements:['Lọc bài và phân trang'],stories:['Editor tìm bài theo category'],
  tasks:['Tách repository','Inject vào service'],starter:'samples/m02/starter/',
  guide:['Di chuyển query từ CLI sang service','Sắp xếp trước Skip/Take'],
  checklist:[{id:'m02-page',criterion:'Hai trang liên tiếp không trùng ID'}],
  referenceSolution:'samples/m02/solution/',evidence:['Transcript query và kết quả test']}
```

Ví dụ một variant cho chủ đề page retrieval trong `VersionCompatibility` bên dưới. Khi xuất bản chủ đề có khác biệt, bộ soạn bài phải bổ sung đủ bốn variant, kể cả trường hợp chưa xác minh. `versionRange` mô tả phạm vi của ví dụ, không khẳng định ngày API ra đời.

```json
{"track":"kx13-core","runtime":"net10.0","package":"Kentico.Xperience.AspNetCore.WebApp",
 "versionRange":"13.0.197 trở lên trong dòng 13, khi dùng net10.0","support":"supported",
 "implementation":"Inject IPageRetriever ở live site để lấy page theo ngữ cảnh hiện hành.",
 "sources":[{"title":"Working with pages in the API","url":"https://docs.kentico.com/13/custom-development/working-with-pages-in-the-api","checkedOn":"2026-12-04"}],
 "checks":[{"kind":"docs","status":"pass","date":"2026-12-04","detail":"Đã đối chiếu page retrieval API của KX13."},
           {"kind":"instance","status":"not-run","detail":"Chưa xác nhận instance và hotfix thực dùng."}]}
```

## Quy tắc compiler

1. ID duy nhất trong mỗi registry. Week/day theo thứ tự, tất cả ID resolve về đúng loại và owner, prerequisite không tự tham chiếu hoặc tạo vòng. Mỗi quiz có một ngày sở hữu. D55 có quiz bài trong `quizId` và quiz tuần 8 trong `extraQuizIds: ["quiz-w08"]`. D56 sở hữu quiz final. Khi release phải có 48 quiz bài, 8 quiz tuần và 1 quiz final, mỗi quiz được đếm đúng một lần. Ngày 7–49 chia hết cho 7 là review, ngày 56 là final. Production yêu cầu đủ 8 tuần, 48 bài, 7 review, 1 final và 8 milestone liên tiếp. Chế độ phát triển cho phép subset, vẫn kiểm các entity đã đưa vào build. Compiler lấy ID và thứ tự cả 56 ngày từ `Week.dayIds`. Ở pilot, mỗi tuần có thể thêm `plannedTitles` cho các ID đang chờ biên soạn. Với D09, compiler lấy metadata từ frontmatter và kiểm `d08` có trong lịch tuần. Ngày chỉ có tên dự kiến sinh một dòng Roadmap. Khi thêm Markdown, bỏ tên dự kiến và dùng frontmatter cho mọi thông tin chi tiết. Chặn ID trùng, tham chiếu ra ngoài lịch và vòng trong các prerequisite đã khai báo. Roadmap có thể hiển thị tên ngày dự kiến mà không tạo trang bài rỗng. Khi build release, mọi ngày trong manifest đều phải có payload thật.
2. Bài chính có đủ mục trong [template](LESSON_TEMPLATE.md), 2–4 exercise gồm ít nhất 2 bắt buộc, 5–10 question. Một câu 1 điểm, chọn đúng tập ID mới được điểm. Mọi câu ngoài multi có 1 đáp án đúng, boolean có 2 lựa chọn. Chặn đáp án trùng/không tồn tại, thiếu giải thích, quiz trống, thời lượng âm.
3. Directive được phép gồm `::sample{id="linq-article"}`, `::exercise{id="ex09-filter"}`, `::quiz{id="quiz09"}`, `::compatibility{id="page-read"}` và block `:::callout{kind="tip"}` kết thúc bằng `:::`. Callout kind nhận note/tip/warning/important/real-world. Heading có ID ổn định do tác giả khai báo qua `## Trì hoãn truy vấn {#deferred}`. Tham chiếu và region phải tồn tại. Không cho đọc sample ngoài danh sách tệp nguồn.
4. Khi phát hành, lưu bản đề tự chứa gồm thứ tự câu, nội dung, lựa chọn, đáp án và giải thích trong `content/quizzes/history/<quizId>/r<revision>.json`. Compiler kiểm khóa `(quizId, revision)` và từ chối thay nội dung bản đã phát hành. Khi sửa đề, tăng revision và giữ bản cũ. Xem lịch sử qua khóa của attempt, kể cả khi hai quiz dùng chung một câu ở nguồn. Điểm lần gần nhất theo submittedAt, không làm thay đổi điểm attempt cũ khi sửa bài.
5. Thông báo lỗi build gồm đường dẫn, ID, field, lỗi và kỳ vọng. `contentVersion` là phiên bản giáo trình, thay đổi độc lập với `schemaVersion` của backup.

## Import, migration và bảo toàn dữ liệu

Export snapshot đầy đủ dưới dạng UTF-8 JSON. File có note/code cá nhân, UI nhắc người dùng tự bảo quản. Parse vào object tạm, kiểm version và courseId, kiểu, enum, thời gian, điểm, ID và quan hệ. Preview số bản ghi theo loại, số sẽ thay và ID không còn trong catalog. Giữ mục có ID cũ trong snapshot để export lại, bỏ qua khỏi thống kê hiện hành. Với ID đổi tên có bảng alias rõ ràng thì map một lần trong migration. Nếu thiết bị nhận thiếu bản đề ứng với attempt, giữ attempt cùng điểm đã ghi và hiển thị “Chưa có phiên bản đề này”. Chỉ giải thích câu sai khi tải được bản đề tương ứng.

v1 là format đầu tiên. Chấp nhận v1 của course hợp lệ; version mới hơn hoặc format cũ chưa có migration phải báo lý do và giữ nguyên trạng thái. Khi có v2, viết hàm thuần v1→v2 kèm fixture trước khi đổi writer. Import ở v1 thay toàn bộ sau confirm, không tự merge. Thử ghi trước khi thay snapshot đang dùng, nếu quota lỗi giữ state cũ và cho xuất backup. Luồng học bình thường vẫn giữ thay đổi mới trong RAM khi autosave thất bại. Test round-trip cả ký tự tiếng Việt, code nhiều dòng, attempts, scroll và preferences.

## Nhập môn và bài tập có hướng dẫn

Course.primerIds xác định thứ tự các bài kind=primer trong content/primers. Manifest.primers nằm trước days trong luồng đọc. Tiến độ và backup v1 dùng lại lesson ID, section ID và exercise ID. Bộ đếm 56 chỉ duyệt manifest.days. Primer dùng bài tự kiểm, không có quiz tính điểm.

Exercise.review liên kết một kỹ năng với lessonId và sectionId đã học. solutionTable chứa columns và rows khi đáp án có dạng bảng. Các bài MVC D16–D20 dùng `lab.practice` để dựng project thực hành từ danh sách đóng gói, ghi đè hoặc bỏ các file thuộc bài tập và giữ riêng bản tham chiếu.
