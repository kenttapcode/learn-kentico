import { readingOrder } from '../../services/content/manifest'
import { useCallback, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { read, type Exercise } from '../../services/content/lesson'
import { type Activities } from '../../services/content/activities'
import type { Manifest } from '../../types/content'
import { statuses, useProgress } from '../../services/progress/context'
import { ExerciseCard } from '../../components/LessonBody'
import { AsyncView } from '../../components/AsyncView'
import { usePageTitle } from '../../pages/Course'
export interface Filters {
  week: string
  topic: string
  level: string
  status: string
}
export const emptyFilters: Filters = {
  week: '',
  topic: '',
  level: '',
  status: '',
}
export const levels = {
  basic: 'Cơ bản',
  intermediate: 'Trung cấp',
  advanced: 'Nâng cao',
}
export function filterExercises(
  items: Activities['exercises'],
  m: Manifest,
  state: Record<string, { status: string }>,
  f: Filters,
) {
  return items.filter((e) => {
    const d = readingOrder(m).find((x) => x.id === e.lessonId)
    return (
      d?.payload &&
      (!f.week || f.week === d.weekId) &&
      (!f.topic || d.tags.includes(f.topic)) &&
      (!f.level || f.level === e.level) &&
      (!f.status || f.status === (state[e.id]?.status ?? 'not-started'))
    )
  })
}
export function ExerciseCenter({ m, a }: { m: Manifest; a: Activities }) {
  usePageTitle('Trung tâm bài tập')
  const { data } = useProgress(),
    [f, filter] = useState(emptyFilters),
    [params, set] = useSearchParams(),
    id = params.get('id')
  const selected = a.exercises.find((e) => e.id === id)
  const load = useCallback(
    (signal: AbortSignal) => read<Exercise>('exercises/' + id, signal),
    [id],
  )
  const items = filterExercises(a.exercises, m, data.exercises, f)
  const options: Record<keyof Filters, [string, string][]> = {
    week: [['intro', 'Nhập môn C#'], ...m.weeks.map((w): [string, string] => [w.id, 'Tuần ' + w.number])],
    topic: [...new Set(readingOrder(m).flatMap((d) => (d.payload ? d.tags : [])))]
      .sort()
      .map((v) => [v, v]),
    level: Object.entries(levels),
    status: Object.entries(statuses),
  }
  return (
    <div className="container workbench">
      <h1 tabIndex={-1}>Trung tâm bài tập</h1>
      <div className="filters">
        {(Object.keys(f) as (keyof Filters)[]).map((k) => (
          <label className="field" key={k}>
            {
              {
                week: 'Tuần',
                topic: 'Chủ đề',
                level: 'Độ khó',
                status: 'Trạng thái',
              }[k]
            }
            <select
              value={f[k]}
              onChange={(e) => {
                filter({ ...f, [k]: e.target.value })
                set({})
              }}
            >
              <option value="">Tất cả</option>
              {options[k].map(([v, t]) => (
                <option key={v} value={v}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        ))}
        <button
          onClick={() => {
            filter(emptyFilters)
            set({})
          }}
        >
          Xóa bộ lọc
        </button>
      </div>
      {selected ? (
        <>
          <Link to="/exercises">Tất cả bài tập</Link> ·{' '}
          <Link to={'/lesson/' + selected.lessonId + '?section=exercises'}>
            Về bài học
          </Link>
          <AsyncView key={selected.id} load={load}>
            {(item) => <ExerciseCard item={item} />}
          </AsyncView>
        </>
      ) : (
        <ul className="resource-list">
          {items.map((e) => (
            <li key={e.id}>
              <div>
                <small>
                  {levels[e.level]} · {m.primers.some((d) => d.id === e.lessonId) ? 'Buổi nhập môn' : 'Ngày'}{' '}
                  {readingOrder(m).find((d) => d.id === e.lessonId)?.day}
                </small>
                <Link to={'/exercises?id=' + e.id}>{e.title}</Link>
              </div>
              <span>
                {statuses[data.exercises[e.id]?.status ?? 'not-started']}
              </span>
            </li>
          ))}
        </ul>
      )}
      {!selected && !items.length && <p>Chưa có bài tập khớp với bộ lọc.</p>}
    </div>
  )
}
