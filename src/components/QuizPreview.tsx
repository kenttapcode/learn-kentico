import { useState } from 'react'
import type { Quiz, Question } from '../services/content/lesson'

import { useStore } from '../services/progress/context'
import { grade, matches } from '../features/quiz/score'
export function QuizPreview({
  quiz,
  questions,
}: {
  quiz: Quiz
  questions: Record<string, Question>
}) {
  const store = useStore()
  const [selected, choose] = useState<Record<string, string[]>>({})
  const [submitted, submit] = useState(false)
  const [missing, warn] = useState(false)
  const items = quiz.questionIds.map((id) => questions[id])
  const correct = (q: Question) => matches(selected[q.id] ?? [], q.correctIds)
  return (
    <form
      className="quiz-panel"
      onSubmit={(event) => {
        event.preventDefault()
        const first = items.find((q) => !selected[q.id]?.length)
        if (first) {
          warn(true)
          document.getElementById(quiz.id + '-' + first.id + '-0')?.focus()
          return
        }
        if (submitted) return
        const attempt = grade(quiz, questions, selected)
        store.update((p) => ({ ...p, attempts: [...p.attempts, attempt] }))
        warn(false)
        submit(true)
      }}
    >
      <div className="panel-heading">
        <h3>{quiz.title}</h3>
        <span>{items.length} câu</span>
      </div>
      {items.map((q, i) => (
        <fieldset key={q.id} disabled={submitted}>
          <legend>
            <span className="number">{i + 1}.</span> {q.prompt}
          </legend>
          {q.code && (
            <pre tabIndex={0}>
              <code>{q.code}</code>
            </pre>
          )}
          {q.kind === 'multi' && <small>Chọn tất cả đáp án đúng.</small>}
          {q.choices.map((c, j) => (
            <label className="option" key={c.id}>
              <input
                id={quiz.id + '-' + q.id + '-' + j}
                name={quiz.id + '-' + q.id}
                type={q.kind === 'multi' ? 'checkbox' : 'radio'}
                checked={selected[q.id]?.includes(c.id) ?? false}
                onChange={(event) => {
                  const checked = event.currentTarget.checked
                  choose((prev) => ({
                    ...prev,
                    [q.id]:
                      q.kind === 'multi'
                        ? checked
                          ? [...(prev[q.id] ?? []), c.id]
                          : (prev[q.id] ?? []).filter((id) => id !== c.id)
                        : [c.id],
                  }))
                }}
              />
              {c.text}
            </label>
          ))}
          {submitted && (
            <div className="feedback">
              <strong>{correct(q) ? 'Đúng' : 'Chưa đúng'}</strong>
              <p>{q.explanation}</p>
              <ul>
                {q.choices.map((c) => (
                  <li key={c.id}>
                    <b>
                      {q.correctIds.includes(c.id)
                        ? 'Đáp án đúng'
                        : 'Đáp án sai'}{' '}
                      · {c.text}
                    </b>{' '}
                    — {c.why}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </fieldset>
      ))}
      {missing && (
        <p role="alert">Hãy trả lời tất cả các câu trước khi xem kết quả.</p>
      )}
      {submitted ? (
        <div className="actions">
          <strong role="status">
            Điểm {items.filter(correct).length}/{items.length}
          </strong>
          <button
            type="button"
            onClick={() => {
              choose({})
              submit(false)
            }}
          >
            Làm lại
          </button>
        </div>
      ) : (
        <button className="primary" type="submit">
          Kiểm tra đáp án
        </button>
      )}
    </form>
  )
}
