import { readingOrder } from '../../services/content/manifest'
import { Link } from 'react-router-dom'
import type { Manifest, UserProgress } from '../../types/content'
import { latestAttempts } from '../../features/quiz/score'
import type { Activities } from '../../services/content/activities'
import { useProgress } from '../../services/progress/context'

export function metrics(m: Manifest, p: UserProgress, a: Activities) {
  const completed = m.days.filter((d) => p.lessons[d.id] === 'completed')
  const review = completed.filter((d) =>
    m.weeks.some((w) => w.assessmentId === d.id),
  ).length
  const owners = new Map(a.quizzes.map((q) => [q.id, q.ownerDayId]))
  const latest = latestAttempts(p.attempts.filter((r) => owners.has(r.quizId)))
  const average = latest.length
    ? Math.round(
        (100 * latest.reduce((n, q) => n + q.earned / q.total, 0)) /
          latest.length,
      )
    : null
  const revise = [
    ...new Set([
      ...latest
        .filter((q) => q.earned < q.total)
        .map((q) => owners.get(q.quizId)!),
      ...p.bookmarks,
    ]),
  ]
    .map((id) => readingOrder(m).find((d) => d.id === id && d.payload))
    .filter((d) => d !== undefined)
  return {
    completed: completed.length,
    main: completed.length - review,
    review,
    average,
    revise,
    seconds: readingOrder(m).reduce((s, d) => s + (p.activeSeconds[d.id] ?? 0), 0),
    weeks: m.weeks.map((w) => ({
      week: w.number,
      n: completed.filter((d) => d.weekId === w.id).length,
    })),
  }
}
export function DashboardProgress({ m, a }: { m: Manifest; a: Activities }) {
  const { data } = useProgress(),
    v = metrics(m, data, a)
  return (
    <section className="dashboard-progress">
      <div className="panel-heading">
        <h2>Tiến độ của tôi</h2>
        <Link to="/backup">Sao lưu tiến độ</Link>
      </div>
      <div className="stat-grid">
        {[
          ['Bài chính', v.main + ' / 48'],
          ['Buổi ôn và đánh giá', v.review + ' / 8'],
          [
            'Điểm quiz trung bình',
            v.average === null ? 'Chưa làm quiz' : v.average + '%',
          ],
          [
            'Thời gian hoạt động trên website',
            Math.floor(v.seconds / 60) + ' phút ' + (v.seconds % 60) + ' giây',
          ],
        ].map(([t, n]) => (
          <div key={t}>
            <small>{t}</small>
            <b>{n}</b>
          </div>
        ))}
      </div>
      <p>Nhập môn C# · {m.primers.filter((d) => data.lessons[d.id] === 'completed').length}/{m.primers.length} buổi</p>
      <h3>Đã hoàn thành {v.completed}/56 ngày</h3>
      <div className="week-progress">
        {v.weeks.map((w) => (
          <label key={w.week}>
            Tuần {w.week} · {w.n}/7
            <progress max={7} value={w.n} />
          </label>
        ))}
      </div>
      <h3>Bài cần ôn tập</h3>
      {v.revise.length ? (
        <ul>
          {v.revise.map((d) => (
            <li key={d.id}>
              <Link to={'/lesson/' + d.id}>{d.title}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          Các bài có câu sai ở lần làm gần nhất hoặc được đánh dấu ôn tập sẽ
          xuất hiện tại đây.
        </p>
      )}
    </section>
  )
}
