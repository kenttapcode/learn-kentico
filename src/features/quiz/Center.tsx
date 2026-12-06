import { useCallback, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useProgress } from '../../services/progress/context'
import { AsyncView } from '../../components/AsyncView'
import { QuizPreview } from '../../components/QuizPreview'
import { type Activities, readArchive } from '../../services/content/activities'
import {
  read,
  group,
  type Quiz,
  type Question,
} from '../../services/content/lesson'
import type { Attempt } from '../../services/progress/store'
import { usePageTitle } from '../../pages/Course'

function History({ a }: { a: Attempt }) {
  const [onlyWrong, filter] = useState(false)
  const load = useCallback(
    (s: AbortSignal) => readArchive(a.quizId, a.revision, s),
    [a.quizId, a.revision],
  )
  return (
    <article className="study-notes">
      <h2>
        Kết quả {a.earned}/{a.total}
      </h2>
      <p>
        Phiên bản đề {a.revision} ·{' '}
        {new Date(a.submittedAt).toLocaleString('vi-VN')}
      </p>
      <AsyncView load={load}>
        {(archive) =>
          archive ? (
            <>
              <label>
                <input
                  type="checkbox"
                  checked={onlyWrong}
                  onChange={(e) => filter(e.target.checked)}
                />{' '}
                Chỉ xem câu sai
              </label>
              {onlyWrong && a.earned === a.total && (
                <p>Bạn đã trả lời đúng toàn bộ.</p>
              )}
              {a.answers
                .filter((r) => !onlyWrong || !r.correct)
                .map((r) => {
                  const q = archive.questions.find((q) => q.id === r.questionId)
                  if (!q)
                    return (
                      <p key={r.questionId}>
                        Thiếu câu {r.questionId} trong bản đề.
                      </p>
                    )
                  return (
                    <section className="history-question" key={q.id}>
                      <h3>{q.prompt}</h3>
                        {q.code && <pre tabIndex={0}>{q.code}</pre>}
                      <p>
                        <b>{r.correct ? 'Đúng' : 'Chưa đúng'}</b> · Đã chọn{' '}
                        {q.choices
                          .filter((c) => r.selectedIds.includes(c.id))
                          .map((c) => c.text)
                          .join(', ')}
                      </p>
                      <p>{q.explanation}</p>
                      <ul>
                        {q.choices.map((c) => (
                          <li key={c.id}>
                            <b>
                              {q.correctIds.includes(c.id) ? 'Đúng' : 'Sai'} ·{' '}
                              {c.text}
                            </b>{' '}
                            — {c.why}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )
                })}
            </>
          ) : (
            <p>Chưa có phiên bản đề này. Điểm đã lưu vẫn được giữ.</p>
          )
        }
      </AsyncView>
    </article>
  )
}
export function QuizCenter({ a }: { a: Activities }) {
  usePageTitle('Trung tâm quiz')
  const { data } = useProgress(),
    [params, set] = useSearchParams(),
    [scope, pick] = useState('')
  const id = params.get('id'),
    selected = a.quizzes.find((q) => q.id === id),
    attempt = data.attempts.find((v) => v.id === params.get('attempt'))
  const load = useCallback(
    async (s: AbortSignal) => {
      const quiz = await read<Quiz>('quizzes/' + id, s)
      return {
        quiz,
        questions: await group<Question>('questions', quiz.questionIds, s),
      }
    },
    [id],
  )
  const scopes = { lesson: 'Bài học', week: 'Theo tuần', final: 'Cuối khóa' }
  const filtered = a.quizzes.filter((q) => !scope || q.scope === scope)
  return (
    <div className="container workbench">
      <h1 tabIndex={-1}>Trung tâm quiz</h1>
      {attempt ? (
        <>
          <Link to="/quizzes">Về danh sách quiz</Link>
          <History key={attempt.id} a={attempt} />
          {a.quizzes.some((q) => q.id === attempt.quizId) && (
            <Link to={'/quizzes?id=' + attempt.quizId}>
              Làm lại đề hiện hành
            </Link>
          )}
        </>
      ) : selected ? (
        <>
          <Link to="/quizzes">Về danh sách quiz</Link> ·{' '}
          <Link to={'/lesson/' + selected.ownerDayId + '?section=quiz'}>
            Về bài học
          </Link>
          <AsyncView key={selected.id} load={load}>
            {(v) => <QuizPreview {...v} />}
          </AsyncView>
        </>
      ) : (
        <>
          <label className="field">
            Loại quiz
            <select value={scope} onChange={(e) => pick(e.target.value)}>
              <option value="">Tất cả</option>
              {Object.entries(scopes).map(([v, t]) => (
                <option key={v} value={v}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <ul className="resource-list">
            {filtered.map((q) => (
              <li key={q.id}>
                <Link to={'/quizzes?id=' + q.id}>{q.title}</Link>
                <small>{scopes[q.scope]}</small>
              </li>
            ))}
          </ul>
          {!filtered.length && <p>Chưa có quiz thuộc loại này.</p>}
        </>
      )}
      <h2>Lịch sử làm bài</h2>
      {!data.attempts.length ? (
        <p>Chưa có lần nộp nào.</p>
      ) : (
        <ol className="resource-list">
          {[...data.attempts]
            .sort(
              (a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt),
            )
            .map((v) => (
              <li key={v.id}>
                <div>
                  <small>
                    {new Date(v.submittedAt).toLocaleString('vi-VN')} · r
                    {v.revision}
                  </small>
                  <button onClick={() => set({ attempt: v.id })}>
                    {a.quizzes.find((q) => q.id === v.quizId)?.title ??
                      v.quizId}{' '}
                    · {v.earned}/{v.total}
                  </button>
                </div>
              </li>
            ))}
        </ol>
      )}
    </div>
  )
}
