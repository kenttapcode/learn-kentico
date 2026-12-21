import { readingOrder } from '../services/content/manifest'
import { useReading } from '../services/progress/reading'
import { StudyNotes } from '../components/StudyNotes'
import { CourseLabs } from '../components/CourseLabs'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import type { Manifest } from '../types/content'
import {
  readLesson,
  type Heading,
  type LessonData,
} from '../services/content/lesson'
import { AsyncView } from '../components/AsyncView'
import { Body } from '../components/LessonBody'
import { Missing } from './Course'

function Reader({ data, m }: { data: LessonData; m: Manifest }) {
  const l = data.lesson,
    intro = l.kind === 'primer',
    w = m.weeks.find((w) => w.id === l.weekId)
  const [params] = useSearchParams(),
    section = params.get('section')
  const headings = useMemo(
    () => data.nodes.filter((n): n is Heading => n.type === 'heading'),
    [data],
  )
  const active = useReading(l.id, headings, section)
  const [expanded, expand] = useState(false)
  const available = readingOrder(m).filter((d) => d.payload),
    i = available.findIndex((d) => d.id === l.id)
  useEffect(() => {
    document.title = l.title + ' · Kentico Lab'
  }, [l.title])
  const links = headings.map((h) => (
    <Link
      key={h.id}
      aria-current={active === h.id ? 'location' : undefined}
      onClick={() => expand(false)}
      to={'/lesson/' + l.id + '?section=' + h.id}
    >
      {h.title}
    </Link>
  ))
  return (
    <div className="reading-grid">
      <article className="reading">
        <p className="crumb">
          <Link to="/roadmap">Lộ trình</Link> / {intro ? 'Nhập môn C#' : 'Tuần ' + w?.number} / {intro ? 'Buổi' : 'Ngày'} {l.day}
        </p>
        <div className="lesson-lead">
          <div className="kicker">
            <i /> {intro ? 'Buổi' : 'Ngày'} {String(l.day).padStart(2, '0')} · {l.tags[0]}
          </div>
          <h1 tabIndex={-1}>{l.title}</h1>
          <p className="intro">{l.outcomes[0]}</p>
          <div className="meta">
            <span>{l.minutes} phút</span>
            <span>
              {
                {
                  basic: 'Cơ bản',
                  intermediate: 'Trung cấp',
                  advanced: 'Nâng cao',
                }[l.level]
              }
            </span>
            {l.exerciseIds.length > 0 && <span>{l.exerciseIds.length} bài tập</span>}
          </div>
          {l.prereqIds.length > 0 && (
            <div className="prerequisites">
              Ôn trước khi học{' '}
              {l.prereqIds.map((id, index) => (
                <span key={id}>
                  {index > 0 && ', '}
                  <Link to={'/lesson/' + id}>
                    {available.find((d) => d.id === id)?.title ?? id}
                  </Link>
                </span>
              ))}
            </div>
          )}
        </div>
        {l.lab && <CourseLabs folder={l.id} />}
        <div className="toc-compact">
          <button aria-expanded={expanded} onClick={() => expand(!expanded)}>
            Trong bài này {expanded ? '−' : '+'}
          </button>
          {expanded && <nav aria-label="Các mục của bài">{links}</nav>}
        </div>
        <div className="prose">
          {data.nodes.map((n, i) => (
            <Body key={i} node={n} data={data} />
          ))}
        </div>
        <StudyNotes id={l.id} />
        <nav className="lesson-footer" aria-label="Chuyển bài">
          {available[i - 1] && (
            <Link to={'/lesson/' + available[i - 1].id}>← Bài trước</Link>
          )}
          <Link to="/roadmap">Về lộ trình</Link>
          {available[i + 1] && (
            <Link to={'/lesson/' + available[i + 1].id}>Bài tiếp →</Link>
          )}
        </nav>
      </article>
      <aside className="toc">
        <nav aria-label="Trong bài này">
          <div className="kicker">Trong bài này</div>
          {links}
        </nav>
      </aside>
    </div>
  )
}
export function LessonPage({ m }: { m: Manifest }) {
  const { id = '' } = useParams()
  const load = useCallback(
    (signal: AbortSignal) => readLesson(id, signal),
    [id],
  )
  if (!readingOrder(m).find((d) => d.id === id)?.payload) return <Missing />
  return (
    <AsyncView key={id} load={load}>
      {(data) => <Reader data={data} m={m} />}
    </AsyncView>
  )
}
