import { lessonGroups, readingOrder } from '../services/content/manifest'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { Manifest } from '../types/content'

import { useProgress, statuses } from '../services/progress/context'
import { AsyncView } from '../components/AsyncView'
import { CourseLabs } from '../components/CourseLabs'
import { loadActivities } from '../services/content/activities'
import { DashboardProgress } from './dashboard/Progress'
export function usePageTitle(title: string) {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = title + ' · Kentico Lab'
    document.querySelector<HTMLElement>('h1')?.focus()
    window.scrollTo(0, 0)
  }, [title, pathname])
}
export function CourseHome({ m }: { m: Manifest }) {
  usePageTitle('Tổng quan')
  const { data } = useProgress()
  const days = readingOrder(m)
  const saved = days.find((d) => d.payload && d.id === data.current?.lessonId)
  const first = saved ?? days.find((d) => d.payload)
  return (
    <div className="container home">
      <section className="hero">
        <div className="hero-copy">
          <div className="kicker">
            <i /> Lộ trình phát triển web
          </div>
          <h1 tabIndex={-1}>
            Học Kentico MVC<span>qua thực hành.</span>
          </h1>
          <p>
            Từ C# đến một Corporate Website CMS hoàn chỉnh với ASP.NET Core MVC
            và Kentico Xperience 13.
          </p>
          <div className="actions">
            {first && (
              <Link className="primary" to={'/lesson/' + first.id}>
                {saved ? 'Học tiếp' : 'Bắt đầu'} {first.weekId === 'intro' ? 'nhập môn · buổi' : 'ngày'} {first.day}{' '}
                <span aria-hidden="true">↗</span>
              </Link>
            )}
            <Link className="ghost-light" to="/roadmap">
              Xem lộ trình <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <figure className="stack">
          <div>
            <small>01 / Nội dung</small>
            <b>Kentico Xperience</b>
          </div>
          <div>
            <small>02 / Ứng dụng</small>
            <b>ASP.NET Core MVC</b>
          </div>
          <div>
            <small>03 / Hiển thị</small>
            <b>Razor View</b>
          </div>
        </figure>
      </section>
      <div className="metrics">
        <span>
          <b>{m.weeks.length}</b> tuần
        </span>
        <span>
          <b>{m.days.length}</b> ngày trong chương trình
        </span>
        <span>
          <b>96</b> giờ học chính
        </span>
      </div>
      <AsyncView load={loadActivities}>
        {(a) => <DashboardProgress m={m} a={a} />}
      </AsyncView>
      <div className="home-columns">
        <section>
          <div className="kicker">Chương trình</div>
          <h2>Mục tiêu khóa học</h2>
          <ul className="outcomes">
            {m.course.outcomes.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </section>
        <aside className="track-card">
          <div className="kicker">Track chính</div>
          <h3>Xperience 13 + ASP.NET Core MVC</h3>
          <p>
            Kentico kết thúc hỗ trợ Xperience 13 ngày 31/12/2026. Khóa học tập
            trung vào kỹ năng làm việc với dự án hiện hữu.
          </p>
          <a href="https://docs.kentico.com/13/release-notes-xperience-13">
            Release notes của Kentico ↗
          </a>
        </aside>
      </div>
    </div>
  )
}
export function Roadmap({ m }: { m: Manifest }) {
  usePageTitle('Lộ trình')
  const { data } = useProgress()
  return (
    <div className="container roadmap">
      <p className="crumb">
        <Link to="/">Tổng quan</Link> / Lộ trình
      </p>
      <h1 tabIndex={-1}>Lộ trình 8 tuần</h1>
      <p className="intro">
        48 bài chính, 7 buổi ôn tập và một đánh giá cuối khóa. Chọn tuần để xem
        mục tiêu và từng ngày học.
      </p>
      <CourseLabs />
      <div className="weeks">
        {lessonGroups(m).map((w) => (
          <details
            key={w.id}
            open={
              w.days.some((d) => d.payload) || undefined
            }
          >
            <summary>
              <span className="week-number">
                {w.number ? String(w.number).padStart(2, '0') : 'C#'}
              </span>
              <span>
                <small>{w.label}</small>
                <strong>{w.title}</strong>
              </span>
              <span className="plus" aria-hidden="true">
                +
              </span>
            </summary>
            <div className="week-content">
              <p>{w.outcomes.join(' ')}</p>
              <ol>
                {w.days
                  .map((d) => (
                    <li key={d.id}>
                      <small>{w.number ? 'Ngày' : 'Buổi'} {d.day}</small>
                      <div>
                        {d.payload ? (
                          <>
                            <Link to={'/lesson/' + d.id}>{d.title} →</Link>
                            <p>
                              {d.minutes} phút · Đầu vào:{' '}
                              {d.prereqIds
                                .map(
                                  (k) => readingOrder(m).find((v) => v.id === k)?.title,
                                )
                                .join(', ') || 'Bắt đầu khóa'}
                            </p>
                            <ul>
                              {d.outcomes.map((o) => (
                                <li key={o}>{o}</li>
                              ))}
                            </ul>
                          </>
                        ) : (
                          d.title
                        )}
                      </div>
                      <small>
                        {d.payload
                          ? statuses[data.lessons[d.id] ?? 'not-started']
                          : 'Dự kiến'}
                      </small>
                    </li>
                  ))}
              </ol>
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
export function Missing() {
  usePageTitle('Chưa có nội dung')
  return (
    <div className="container">
      <h1 tabIndex={-1}>Nội dung chưa có trong chương trình</h1>
      <Link to="/roadmap">Về lộ trình</Link>
    </div>
  )
}
