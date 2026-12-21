---
{
  "id": "d09",
  "weekId": "w02",
  "day": 9,
  "kind": "lesson",
  "title": "LINQ trên collection",
  "minutes": 120,
  "level": "basic",
  "prereqIds": [
    "d08"
  ],
  "outcomes": [
    "Dùng Where để giữ bài đã đăng và Select để chọn dữ liệu hiển thị.",
    "Xếp bài cùng điểm theo mã tăng dần.",
    "Kiểm tra cả bản nháp được điểm cao và danh sách rỗng."
  ],
  "tags": [
    "C#",
    "LINQ",
    "Article Listing"
  ],
  "sampleIds": [
    "public-titles"
  ],
  "exerciseIds": [
    "ex09-ids",
    "ex09-cards"
  ],
  "quizId": "quiz09",
  "compatibilityIds": [],
  "sources": [
    {
      "title": "Introduction to LINQ queries",
      "url": "https://learn.microsoft.com/en-us/dotnet/csharp/linq/get-started/introduction-to-linq-queries",
      "checkedOn": "2026-12-04"
    },
    {
      "title": "Enumerable.ThenBy",
      "url": "https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.thenby?view=net-10.0",
      "checkedOn": "2026-12-04"
    }
  ],
  "lab": {
    "directory": "samples/m02/day-09",
    "files": [
      "README.md",
      "starter/ArticleLab.csproj",
      "starter/Listing.cs",
      "shared/Program.cs",
      "shared/Article.cs",
      "shared/Checks.cs"
    ]
  }
}
---
## Tổng quan {#overview}

Trang Article Listing đang hiển thị cả bài biên tập viên chưa công bố. Việc đầu tiên là quyết định bài nào được xuất hiện. Việc tiếp theo là sắp chúng đúng thứ tự và chỉ đưa dữ liệu cần thiết cho giao diện. Trong bài này bạn viết hai method C# thực hiện ba bước đó trên collection trong bộ nhớ.

Dùng 10 phút đầu mở thư mục `d09` và tìm hai thư mục con `starter` và `shared`. Chạy `dotnet --version`, sau đó chạy `dotnet run --project starter`. Bạn cần .NET SDK 10.0.401 hoặc bản vá cùng feature band. Kết quả đầu tiên là `Routing, Razor`. Trong `shared/Article.cs`, đọc từ trái sang phải bốn field của Article: ID, title, trạng thái Published và Rank. Nếu mới gặp lambda, hãy đọc `a => a.Published` thành “nhận một bài a, trả về giá trị Published của nó”.

Ôn cách truyền predicate ở [ngày 8](#/lesson/d08?section=theory). Sau phần khởi động, dành 30 phút đọc và thử ví dụ, 55 phút làm hai bài tập, 15 phút làm quiz và 10 phút đối chiếu lỗi. Đầu ra cuối buổi là một listing có thể kiểm lại qua CLI.

## Ba bước của truy vấn {#theory}

`IEnumerable<Article>` mô tả một nguồn có thể duyệt lần lượt. Với LINQ to Objects, mỗi toán tử nhận nguồn từ bước trước và tạo một bước xử lý. Khi viết `Where`, bạn đưa vào một predicate trả về bool cho **từng Article**. Predicate đạt thì bài đi tiếp. Thứ tự còn lại giống thứ tự duyệt ban đầu.

`Select` trả một giá trị mới cho mỗi phần tử đi vào. Nếu selector trả title, kết quả có kiểu phần tử string. Nếu selector tạo ArticleCard, kết quả là dãy ArticleCard. Sau khi chỉ còn string, bạn sẽ không còn field Rank để sắp xếp. Vì vậy hãy tự hỏi sau mỗi bước: phần tử hiện có kiểu gì, còn đủ dữ liệu cho bước sau không?

| Bước | Dữ liệu còn lại | Điều có thể kiểm |
|---|---|---|
| Nguồn | 3 Routing, 2 Preview, 1 Razor | ID 2 là draft dù có rank cao nhất |
| Where Published | 3 Routing, 1 Razor | Đúng hai bài public |
| OrderBy ID | 1 Razor, 3 Routing | ID tăng dần |
| Select Title | Razor, Routing | Kiểu phần tử đã thành string |

Việc gán một query vào biến thường mới mô tả cách duyệt. `foreach`, `ToArray()` hoặc một phép toán tiêu thụ dãy như `string.Join` sẽ yêu cầu kết quả. Where có thể quyết định từng phần tử khi duyệt, còn sắp thứ tự cần xem dữ liệu để xác định thứ hạng. Hai lần duyệt có thể lặp lại công việc. Dùng một mảng khi cần chốt kết quả cho response hiện tại. Khi chỉ cần duyệt một lần, có thể giữ query để tránh cấp phát mảng trung gian.

## Từ Array methods sang LINQ {#comparison}

Trong TypeScript, bạn có thể viết phép chọn title như sau.

```typescript
const titles = articles.filter(a => a.published).map(a => a.title);
```

Với Array, cả filter và map tính kết quả ngay khi gọi. Với IEnumerable trong C#, Where và Select thường chờ đến lúc duyệt. Nếu thêm một bài public sau khi khai báo query nhưng trước lúc duyệt, bài ấy có thể xuất hiện. Muốn giữ snapshot tại thời điểm khai báo, gọi ToArray ngay ở thời điểm đó. Cả hai cách đều hữu ích khi bạn xác định rõ ai sở hữu dữ liệu và lúc nào view cần dùng nó.

:::callout{kind="tip"}
Khi so với JavaScript, chú ý rằng Array.sort thay đổi thứ tự mảng gốc. Với LINQ to Objects, OrderBy tạo thứ tự cho việc duyệt kết quả. Có thể kiểm bằng cách in ID trong seed trước và sau khi duyệt query.
:::

## Đọc và chạy ví dụ {#examples}

Mở `shared/Program.cs` để xem ví dụ. Nó cố ý giữ thứ tự ban đầu để bạn thấy riêng tác dụng của Where và Select.

::sample{id="public-titles"}

ID 3 đi qua predicate trước nên Routing xuất hiện trước Razor. Hãy thử thêm `.OrderBy(article => article.Id)` giữa Where và Select. Dự đoán output rồi chạy lại. Nếu đặt OrderBy sau Select, biến trong lambda lúc này là string. Compiler sẽ báo lỗi khi truy cập thuộc tính Id trên string.

## Áp dụng cho Article Listing {#application}

Trong Corporate Website CMS, editor có thể cho một bài quan trọng rank cao hơn. Hai bài cùng rank vẫn cần một quy tắc phá hòa để giao diện không nhảy thứ tự khi nguồn trả dữ liệu theo cách khác. Quy ước của lab là **rank giảm dần, rồi ID tăng dần**. Với seed hiện tại, kết quả đúng là Razor trước Routing. Đưa thêm một bài ID lớn nhưng rank cao hơn vào bộ test sẽ bắt được lỗi chỉ sắp theo ID.

:::callout{kind="real-world"}
Hôm nay Published là field bool trong dữ liệu mẫu. Khi sang Xperience 13, việc chọn bản draft hoặc published còn phụ thuộc context của CMS. Giữ contract ArticleCard để về sau thay nguồn đọc mà không phải đổi cách view nhận dữ liệu. Kết quả chạy trên List chỉ xác minh logic trong bộ nhớ.
:::

## Thực hành trong IDE {#exercises}

Mở `starter/Listing.cs`. Sau tên mỗi hàm có `=> [];`, nghĩa là trả ngay một mảng rỗng. Chạy `dotnet run --project starter -- check-ids` một lần để thấy các dòng `FAIL` ban đầu.

Giữ nguyên phần khai báo đến hết dấu `)`. **Thay cả cụm `=> [];`** bằng một cặp ngoặc nhọn và đặt lệnh `return` bên trong. Ví dụ, bước chuyển cú pháp đầu tiên vẫn trả mảng rỗng như sau.

```csharp
public static int[] PublishedIds(IEnumerable<Article> articles)
{
    return [];
}
```

Bây giờ thay `[]` sau `return` bằng truy vấn của bạn. Làm tương tự cho `Cards`, giữ kiểu trả về `ArticleCard[]`. Bộ kiểm tra trong `shared/Checks.cs` tự tạo cả nguồn rỗng lẫn bài 7. Giữ nguyên dữ liệu mẫu để đối chiếu lần chạy cuối.

::exercise{id="ex09-ids"}

::exercise{id="ex09-cards"}

## Tự kiểm tra {#quiz}

Làm lần lượt sáu câu trước khi xem giải thích. Với câu dự đoán output, đánh dấu lúc dãy thực sự được duyệt.

::quiz{id="quiz09"}

## Lỗi thường gặp và cách debug {#debug}

| Triệu chứng | Điểm kiểm tra | Cách sửa |
|---|---|---|
| Draft đứng đầu | In ID ngay sau Where; ID 2 có rank 99 | Kiểm tra lại predicate trước khi sắp |
| Bài ID 7 có rank cao nhưng đứng cuối | Xem có hai lần gọi OrderBy hay không | Giữ OrderByDescending cho rank, dùng ThenBy cho ID |
| Seed ban đầu bị đổi thứ tự | In dãy gốc sau khi lấy kết quả | Dùng query sắp thứ tự, bỏ thao tác sort tại chỗ |
| Thêm dữ liệu rồi output khác dự đoán | Đặt breakpoint tại ToArray hoặc foreach | Chọn rõ thời điểm materialize, kiểm cả dữ liệu trước và sau khi duyệt |

## Ghi nhớ và đọc thêm {#summary}

- **Where** quyết định phần tử nào đi tiếp. **Select** quyết định hình dạng của từng phần tử đi ra.
- **OrderByDescending + ThenBy** thể hiện hai tiêu chí sắp xếp theo đúng thứ tự ưu tiên.
- **ToArray** chốt kết quả của lần duyệt. Hãy tự giải thích vì sao seed có draft rank cao và hai bài public bằng rank.
- Trước khi kết thúc, chạy lại cả hai lệnh check. Nếu ca nào còn FAIL, đối chiếu output của ca đó với bảng ở phần lý thuyết.

[Ngày 10](#/lesson/d10?section=theory) sẽ dùng lại thứ tự này khi phân trang và tìm hiểu khác biệt giữa IEnumerable và IQueryable. Đọc thêm [Introduction to LINQ queries](https://learn.microsoft.com/en-us/dotnet/csharp/linq/get-started/introduction-to-linq-queries) và [Enumerable.ThenBy](https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.thenby?view=net-10.0).
