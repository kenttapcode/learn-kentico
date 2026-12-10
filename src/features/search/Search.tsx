import { useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AsyncView } from '../../components/AsyncView'
import { read } from '../../services/content/lesson'
import { usePageTitle } from '../../pages/Course'
import { fold, search, type SearchRecord } from '../../services/content/search'
const loadIndex = (s: AbortSignal) => read<SearchRecord[]>('search', s)
const labels: Record<string, string> = {
  lesson: 'Bài học',
  section: 'Mục trong bài',
  exercise: 'Bài tập',
  glossary: 'Thuật ngữ',
  'cheat-sheet': 'Cheat sheet',
  'common-error': 'Lỗi thường gặp',
  'version-guide': 'Tương thích phiên bản',
}
export function Search() {
  usePageTitle('Tìm kiếm')
  const [params, set] = useSearchParams(),
    q = params.get('q') ?? '',
    input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    input.current?.focus()
  }, [])
  return (
    <div className="container workbench">
      <h1 tabIndex={-1}>Tìm trong khóa học</h1>
      <label className="field">
        Từ khóa
        <input
          type="search"
          ref={input}
          value={q}
          placeholder="LINQ, phân trang, IPageRetriever…"
          onChange={(e) =>
            set(e.target.value ? { q: e.target.value } : {}, { replace: true })
          }
        />
      </label>
      <AsyncView load={loadIndex}>
        {(records) => {
          const rows = search(records, q)
          if (!q.trim())
            return (
              <p>
                Thử tìm <Link to="/search?q=phan%20trang">phân trang</Link> hoặc{' '}
                <Link to="/search?q=IPageRetriever">IPageRetriever</Link>.
              </p>
            )
          return (
            <>
              <p role="status">
                {rows.length
                  ? rows.length + ' kết quả'
                  : 'Không có kết quả. Hãy thử từ khóa ngắn hơn hoặc bỏ dấu.'}
              </p>
              <ul className="resource-list">
                {rows.map((r) => {
                  const at = Math.max(
                    0,
                    fold(r.text).indexOf(fold(q.trim())) - 35,
                  )
                  return (
                    <li key={r.route}>
                      <div>
                        <small>
                          {labels[r.type]}
                          {r.day
                            ? (r.week ? ' · Tuần ' + r.week + ' · Ngày ' : ' · Buổi nhập môn ') + r.day
                            : ''}
                        </small>
                        <Link to={r.route.slice(1)}>{r.title}</Link>
                        <p>
                          {at > 0 ? '…' : ''}
                          {r.text.slice(at, at + 180)}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </>
          )
        }}
      </AsyncView>
    </div>
  )
}
