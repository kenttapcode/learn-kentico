import { useCallback } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AsyncView } from '../../components/AsyncView'
import { group, read } from '../../services/content/lesson'
import type {
  Compatibility,
  Knowledge,
  KnowledgeKind,
  KnowledgeSummary,
  Sample,
} from '../../types/content'
import { usePageTitle } from '../Course'

const sections: Record<KnowledgeKind, string> = {
  glossary: 'Thuật ngữ',
  'cheat-sheet': 'Cheat sheet',
  'common-error': 'Lỗi thường gặp',
  'version-guide': 'Tương thích phiên bản',
}
const tracks = {
  'k12-mvc5': 'Kentico 12 MVC',
  'kx13-mvc5': 'Xperience 13 MVC 5',
  'kx13-core': 'Xperience 13 ASP.NET Core',
  xbyk: 'Xperience by Kentico',
}
const support = {
  supported: 'Có hỗ trợ theo tài liệu',
  deprecated: 'Đã được hãng đánh dấu deprecated',
  unavailable: 'Không có API tương ứng',
  unverified: 'Chưa xác minh',
}
const kinds = { docs: 'Tài liệu', build: 'Build', instance: 'Instance' }
const checks = { pass: 'Đạt', fail: 'Lỗi', 'not-run': 'Chưa chạy' }
const loadIndex = (s: AbortSignal) =>
  read<KnowledgeSummary[]>('knowledge-index', s)
const entryPath = (id: string) => '/knowledge?id=' + id

function CompatibilityTable({ record }: { record: Compatibility }) {
  return (
    <section>
      <h2 id={record.id}>{record.topic}</h2>
      <div
        className="table-scroll reference-table"
        role="region"
        aria-labelledby={record.id}
        tabIndex={0}
      >
        <table aria-labelledby={record.id}>
          <thead>
            <tr>
              <th scope="col">Track</th>
              <th scope="col">Runtime và package</th>
              <th scope="col">Cách áp dụng</th>
              <th scope="col">Bằng chứng</th>
            </tr>
          </thead>
          <tbody>
            {record.variants.map((v) => (
              <tr key={v.track}>
                <th scope="row">{tracks[v.track]}</th>
                <td>
                  <p>{v.runtime}</p>
                  {v.package && (
                    <p>
                      <code>{v.package}</code>
                    </p>
                  )}
                  {v.versionRange && <p>{v.versionRange}</p>}
                </td>
                <td>
                  <p>{support[v.support]}</p>
                  <p>{v.implementation}</p>
                  {v.replacement && <p>{v.replacement}</p>}
                </td>
                <td>
                  {v.checks.map((c) => (
                    <p key={c.kind + c.detail}>
                      <strong>
                        {kinds[c.kind]} · {checks[c.status]}
                      </strong>
                      {c.date && ' · ' + c.date}
                      {c.target && ' · ' + c.target}
                      {' · ' + c.detail}
                    </p>
                  ))}
                  <ul>
                    {v.sources.map((s) => (
                      <li key={s.url}>
                        <a href={s.url}>{s.title}</a> · {s.checkedOn}
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function EntryBody({
  entry,
  sample,
  topics,
}: {
  entry: Knowledge
  sample?: Sample & { code: string }
  topics: Compatibility[]
}) {
  usePageTitle(entry.title)
  return (
    <article className="reference-content">
      <h1 id={entry.id} tabIndex={-1}>
        {entry.title}
      </h1>
      <p>{entry.body}</p>
      {entry.points && (
        <ul>
          {entry.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      {sample && (
        <section className="reference-panel">
          <h2>Ví dụ từ lab</h2>
          <p>
            <code>{sample.path}</code> · {sample.runtime}
          </p>
          <pre tabIndex={0}>
            <code>{sample.code}</code>
          </pre>
          <p>
            <code>{sample.command}</code>
          </p>
          <p>
            <strong>Kết quả mong đợi</strong> · {sample.expected}
          </p>
          {sample.checks.map((c) => (
            <p key={c.kind + c.detail}>
              <strong>
                {kinds[c.kind]} · {checks[c.status]}
              </strong>{' '}
              · {c.detail}
            </p>
          ))}
        </section>
      )}
      {topics.map((record) => (
        <CompatibilityTable key={record.id} record={record} />
      ))}
      {entry.lessonLinks && (
        <>
          <h2>Bài học liên quan</h2>
          <ul>
            {entry.lessonLinks.map((link) => (
              <li key={link.lessonId + '#' + link.sectionId}>
                <Link
                  to={'/lesson/' + link.lessonId + '?section=' + link.sectionId}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
      {entry.sourceUrl && (
        <p>
          <a href={entry.sourceUrl}>Tài liệu chính thức</a>
          {entry.checkedOn && ' · Kiểm ngày ' + entry.checkedOn}
        </p>
      )}
    </article>
  )
}

function Entry({ id }: { id: string }) {
  const load = useCallback(
    async (s: AbortSignal) => {
      const entry = await read<Knowledge>('knowledge/' + id, s)
      const [sample, compatibility] = await Promise.all([
        entry.sampleId
          ? read<Sample & { code: string }>('samples/' + entry.sampleId, s)
          : undefined,
        group<Compatibility>('compatibility', entry.compatibilityIds ?? [], s),
      ])
      return { entry, sample, topics: Object.values(compatibility) }
    },
    [id],
  )
  return (
    <>
      <Link to="/knowledge">Về kho kiến thức</Link>
      <AsyncView load={load}>{(data) => <EntryBody {...data} />}</AsyncView>
    </>
  )
}

function KnowledgeIndex({
  entries,
  missing,
}: {
  entries: KnowledgeSummary[]
  missing: boolean
}) {
  usePageTitle('Kho kiến thức')
  return (
    <>
      <h1 tabIndex={-1}>Kho kiến thức</h1>
      {missing && <p>Mục tra cứu này chưa có trong khóa học.</p>}
      <p>
        <Link to="/search">Tìm trong khóa học</Link>
      </p>
      {Object.entries(sections).map(([kind, title]) => {
        const group = entries.filter((entry) => entry.kind === kind)
        return (
          group.length > 0 && (
            <section key={kind} aria-labelledby={kind}>
              <h2 id={kind}>{title}</h2>
              <ul className="resource-list">
                {group.map((item) => (
                  <li key={item.id}>
                    <Link to={entryPath(item.id)}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        )
      })}
    </>
  )
}

export function KnowledgePage() {
  const [params] = useSearchParams()
  const id = params.get('id')
  return (
    <div className="container workbench">
      <AsyncView load={loadIndex}>
        {(entries) =>
          id && entries.some((e) => e.id === id) ? (
            <Entry key={id} id={id} />
          ) : (
            <KnowledgeIndex entries={entries} missing={Boolean(id)} />
          )
        }
      </AsyncView>
    </div>
  )
}
