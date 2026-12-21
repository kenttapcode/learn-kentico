import { createElement, useRef, useState, type CSSProperties } from 'react'
import { useStore, useProgress, statuses } from '../services/progress/context'
import { initialExercise } from '../services/progress/store'
import { QuizPreview } from './QuizPreview'
import type {
  DocNode,
  Block,
  LessonData,
  Exercise,
} from '../services/content/lesson'

function Code({ block, filename }: { block: Block; filename?: string }) {
  const ref = useRef<HTMLElement>(null)
  const [message, set] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(block.code)
      set('Đã sao chép')
    } catch {
      const selection = window.getSelection()
      if (ref.current && selection) {
        const range = document.createRange()
        range.selectNodeContents(ref.current)
        selection.removeAllRanges()
        selection.addRange(range)
      }
      set('Đã chọn code. Dùng lệnh sao chép của thiết bị.')
    }
  }
  return (
    <div className="code-frame">
      <div className="code-title">
        <span>{filename ?? block.language}</span>
        <button onClick={copy}>Sao chép</button>
      </div>
      <pre tabIndex={0}>
        <code ref={ref}>
          {block.lines.map((line, i) => (
            <span key={i}>
              {line.map((t, j) => (
                <span
                  className="token"
                  key={j}
                  style={t.style as CSSProperties}
                >
                  {t.text}
                </span>
              ))}
              {i < block.lines.length - 1 ? '\n' : ''}
            </span>
          ))}
        </code>
      </pre>
      <span role="status">{message}</span>
    </div>
  )
}
export function ExerciseCard({ item }: { item: Exercise }) {
  const store = useStore(),
    state = useProgress().data.exercises[item.id] ?? initialExercise
  return (
    <section className="exercise">
      <div className="kicker">
        {item.level === 'basic' ? 'Cơ bản' : 'Ứng dụng'}
      </div>
      <h3>{item.title}</h3>
      {item.review && (
        <p>Ôn trước khi làm · <a href={'#/lesson/' + item.review.lessonId + '?section=' + item.review.sectionId}>{item.review.topic}</a></p>
      )}
      <p>{item.prompt}</p>
      {item.input && (
        <p>
          <b>Đầu vào</b> · {item.input}
        </p>
      )}
      {item.expected && (
        <p className="exercise-expected">
          <b>Kết quả mong đợi</b> · {item.expected}
        </p>
      )}
      <label className="field">
        Trạng thái bài tập
        <select
          value={state.status}
          onChange={(e) =>
            store.editExercise(item.id, {
              status: e.target.value as typeof state.status,
            })
          }
        >
          {Object.entries(statuses).map(([v, t]) => (
            <option key={v} value={v}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <h4>Tiêu chí hoàn thành</h4>
      <ul>
        {item.acceptance.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
      <details>
        <summary>Gợi ý</summary>
        <p>{item.hint}</p>
      </details>
      <details>
        <summary>Lời giải và giải thích</summary>
        {item.solutionTable ? (
          <>
            <p>{item.solution}</p>
            <div className="table-scroll" role="region" aria-label={'Bảng đối chiếu · ' + item.title} tabIndex={0}>
              <table>
                <thead><tr>{item.solutionTable.columns.map((column) => (
                  <th key={column} scope="col">{column}</th>
                ))}</tr></thead>
                <tbody>{item.solutionTable.rows.map((row, i) => (
                  <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
                ))}</tbody>
              </table>
            </div>
          </>
        ) : (
          <pre tabIndex={0}><code>{item.solution}</code></pre>
        )}
        <p>{item.explanation}</p>
        <b>Lỗi thường gặp</b>
        <ul>
          {item.commonMistakes.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </details>
      <details>
        <summary>Code và ghi chú của tôi</summary>
        <p>Chạy code trong starter .NET trên máy của bạn.</p>
        {(['code', 'note'] as const).map((k) => (
          <label key={k} className="field">
            {k === 'code' ? 'Code tự viết' : 'Ghi chú bài tập'}
            <textarea
              value={state[k]}
              onBlur={store.flush}
              onChange={(e) =>
                store.editExercise(item.id, { [k]: e.target.value }, true)
              }
            />
          </label>
        ))}
      </details>
    </section>
  )
}
const tags = {
  paragraph: 'p',
  emphasis: 'em',
  strong: 'strong',
  blockquote: 'blockquote',
  listItem: 'li',
  delete: 'del',
  tableCell: 'td',
  tableRow: 'tr',
} as const
export function Body({ node: n, data }: { node: DocNode; data: LessonData }) {
  const children =
    'children' in n
      ? n.children.map((v, i) => <Body key={i} node={v} data={data} />)
      : null
  switch (n.type) {
    case 'heading':
      return createElement('h' + n.depth, { id: n.id, tabIndex: -1 }, n.title)
    case 'text':
      return n.value
    case 'inlineCode':
      return <code>{n.value}</code>
    case 'code':
      return <Code block={n} />
    case 'sample': {
      const s = data.samples[n.id]
      const { lab, id } = data.lesson
      const file = lab && s.path.startsWith(lab.directory + '/')
        ? id + s.path.slice(lab.directory.length)
        : s.path
      const request = /^(GET|POST) /.test(s.command)
      return (
        <div className="sample">
          <Code block={n.block} filename={file + ' · ' + s.runtime} />
          <p>
            <b>{request ? 'Khi web đã chạy, thử yêu cầu' : 'Lệnh kiểm tra ví dụ'}</b>{' '}
            <code>{s.command}</code>
          </p>
          <p className="expected">
            <b>Kết quả mong đợi</b>{' '}
            <code style={{ whiteSpace: 'pre-wrap' }}>{s.expected}</code>
          </p>
        </div>
      )
    }
    case 'quiz':
      return (
        <QuizPreview quiz={data.quizzes[n.id]} questions={data.questions} />
      )
    case 'exercise':
      return <ExerciseCard item={data.exercises[n.id]} />
    case 'compatibility':
      return (
        <section>
          <h3>{data.compatibility[n.id].topic}</h3>
          {data.compatibility[n.id].variants.map((v) => (
            <p key={v.track}>
              <b>{v.track}</b> · {v.implementation}
            </p>
          ))}
        </section>
      )
    case 'list':
      return n.ordered ? (
        <ol start={n.start}>{children}</ol>
      ) : (
        <ul>{children}</ul>
      )
    case 'link':
      return <a href={n.url}>{children}</a>
    case 'break':
      return <br />
    case 'thematicBreak':
      return <hr />
    case 'callout':
      return (
        <aside className="callout">
          <strong>
            {
              {
                note: 'Ghi chú',
                tip: 'Mẹo thực hành',
                important: 'Quan trọng',
                warning: 'Lưu ý',
                'real-world': 'Trong dự án',
              }[n.kind]
            }
          </strong>
          {children}
        </aside>
      )
    case 'table': {
      const [header, ...rows] = n.children
      return (
        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Bảng minh họa"
        >
          <table>
            <thead>
              <tr>
                {header &&
                  'children' in header &&
                  header.children.map((cell, i) => (
                    <th scope="col" key={i}>
                      {'children' in cell &&
                        cell.children.map((v, j) => (
                          <Body key={j} node={v} data={data} />
                        ))}
                    </th>
                  ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((v, i) => (
                <Body key={i} node={v} data={data} />
              ))}
            </tbody>
          </table>
        </div>
      )
    }
    default:
      return createElement(tags[n.type], null, children)
  }
}
