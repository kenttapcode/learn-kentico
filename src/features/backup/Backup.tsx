import { readingOrder } from '../../services/content/manifest'
import { useRef, useState } from 'react'
import { useProgress, useStore } from '../../services/progress/context'
import { parseProgress } from '../../services/progress/store'
import type { Manifest, UserProgress } from '../../types/content'
import { matches } from '../quiz/score'
import {
  loadActivities,
  readArchive,
  type Activities,
} from '../../services/content/activities'
import { usePageTitle } from '../../pages/Course'

function counts(p: UserProgress) {
  return {
    'Bài học': Object.keys(p.lessons).length,
    'Bài tập': Object.keys(p.exercises).length,
    'Lần nộp quiz': p.attempts.length,
    Bookmark: p.bookmarks.length,
    'Ghi chú bài học': Object.keys(p.notes).length,
    'Bài có thời gian học': Object.keys(p.activeSeconds).length,
    'Mục checklist đã đánh dấu': Object.values(p.milestoneChecks).reduce(
      (total, items) => total + items.length,
      0,
    ),
  }
}
export function unknownIds(p: UserProgress, m: Manifest, a: Activities) {
  const missing = new Set<string>()
  function check(refs: string[], known: string[]) {
    const ids = new Set(known)
    for (const ref of refs) if (!ids.has(ref)) missing.add(ref)
  }
  check(
    [
      ...Object.keys(p.lessons),
      ...p.bookmarks,
      ...Object.keys(p.notes),
      ...Object.keys(p.activeSeconds),
      ...(p.current ? [p.current.lessonId] : []),
    ],
    readingOrder(m).map((d) => d.id),
  )
  check(
    Object.keys(p.exercises),
    a.exercises.map((e) => e.id),
  )
  check(
    p.attempts.map((v) => v.quizId),
    a.quizzes.map((q) => q.id),
  )
  check(
    Object.keys(p.milestoneChecks),
    m.weeks.map((w) => w.milestoneId),
  )
  return [...missing]
}
export async function validateHistory(p: UserProgress, a: Activities) {
  const signal = new AbortController().signal
  const groups = new Map<string, UserProgress['attempts']>()
  for (const attempt of p.attempts) {
    if (!a.quizzes.some((q) => q.id === attempt.quizId)) continue
    const key = attempt.quizId + '/r' + attempt.revision,
      group = groups.get(key)
    if (group) group.push(attempt)
    else groups.set(key, [attempt])
  }
  for (const attempts of groups.values()) {
    const first = attempts[0],
      archive = await readArchive(first.quizId, first.revision, signal)
    if (!archive) continue
    for (const attempt of attempts) {
      if (
        archive.questions.length !== attempt.total ||
        attempt.answers.some((answer) => {
          const q = archive.questions.find((q) => q.id === answer.questionId)
          return (
            !q ||
            (q.kind !== 'multi' && answer.selectedIds.length !== 1) ||
            answer.selectedIds.some(
              (id) => !q.choices.some((c) => c.id === id),
            ) ||
            answer.correct !== matches(answer.selectedIds, q.correctIds)
          )
        })
      )
        throw Error('Lần nộp không khớp với bản đề đã lưu.')
    }
  }
}
export function Backup({ m }: { m: Manifest }) {
  usePageTitle('Sao lưu tiến độ')
  const store = useStore(),
    { data } = useProgress(),
    [preview, set] = useState<UserProgress>(),
    [error, fail] = useState(''),
    [info, tell] = useState('')
  const input = useRef<HTMLInputElement>(null),
    request = useRef(0)
  function clear() {
    request.current++
    set(undefined)
    if (input.current) input.current.value = ''
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([store.exportBackup()], { type: 'application/json' }),
    )
    const link = document.createElement('a')
    link.href = url
    link.download = m.course.id + '-progress.json'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const old = counts(data),
    [extra, showExtra] = useState<string[]>([])
  return (
    <div className="container workbench">
      <h1 tabIndex={-1}>Sao lưu tiến độ</h1>
      <p>
        Chuyển bài đã học, lịch sử quiz, ghi chú và code qua một tệp JSON. Tệp
        chứa nội dung cá nhân của bạn.
      </p>
      <button className="primary" onClick={download}>
        Xuất tiến độ JSON
      </button>
      <section className="study-notes">
        <h2>Khôi phục từ thiết bị khác</h2>
        <label className="field">
          Chọn backup JSON
          <input
            ref={input}
            type="file"
            accept=".json,application/json"
            onChange={async (e) => {
              const i = ++request.current,
                file = e.target.files?.[0]
              set(undefined)
              tell('')
              fail('')
              if (!file) return
              try {
                const parsed = parseProgress(await file.text(), m.course.id)
                const a = await loadActivities(new AbortController().signal)
                await validateHistory(parsed, a)
                if (i === request.current) {
                  showExtra(unknownIds(parsed, m, a))
                  set(parsed)
                }
              } catch (err) {
                if (i === request.current) fail((err as Error).message)
              }
            }}
          />
        </label>
        {preview && (
          <div>
            <h3>Xem trước khi thay thế</h3>
            <p>
              {preview.courseId} · Giáo trình {preview.contentVersion} · Backup
              v{preview.schemaVersion}
            </p>
            <table>
              <thead>
                <tr>
                  <th>Dữ liệu</th>
                  <th>Hiện tại</th>
                  <th>Trong backup</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(counts(preview)).map(([k, n]) => (
                  <tr key={k}>
                    <th>{k}</th>
                    <td>{old[k as keyof typeof old]}</td>
                    <td>{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {extra.length > 0 && (
              <p>
                ID ngoài danh mục sẽ được giữ để sao lưu lại: {extra.join(', ')}
                .
              </p>
            )}
            <p>
              Xác nhận sẽ thay toàn bộ tiến độ và tùy chọn đang lưu trên thiết
              bị này.
            </p>
            <div className="actions">
              <button
                className="primary"
                onClick={() => {
                  try {
                    store.importBackup(JSON.stringify(preview))
                    fail('')
                    clear()
                    tell('Đã khôi phục tiến độ.')
                  } catch (err) {
                    fail((err as Error).message)
                  }
                }}
              >
                Xác nhận thay thế
              </button>
              <button
                onClick={() => {
                  clear()
                  fail('')
                  tell('Đã hủy nhập backup.')
                }}
              >
                Hủy
              </button>
            </div>
          </div>
        )}
        {error && <p role="alert">{error}</p>}
        <p role="status">{info}</p>
      </section>
    </div>
  )
}
