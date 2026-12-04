import { Link } from 'react-router-dom'
import { useStore, useProgress } from '../services/progress/context'
export function StudyNotes({ id }: { id: string }) {
  const store = useStore(),
    { data, status } = useProgress()
  const completed = data.lessons[id] === 'completed',
    marked = data.bookmarks.includes(id)
  return (
    <section className="study-notes" aria-label="Tiến độ bài học">
      <div className="actions">
        <button
          aria-pressed={completed}
          onClick={() =>
            store.update((p) => ({
              ...p,
              lessons: {
                ...p.lessons,
                [id]: completed ? 'in-progress' : 'completed',
              },
            }))
          }
        >
          {completed ? 'Mở lại bài đã hoàn thành' : 'Đánh dấu hoàn thành'}
        </button>
        <button
          aria-pressed={marked}
          onClick={() =>
            store.update((p) => ({
              ...p,
              bookmarks: marked
                ? p.bookmarks.filter((k) => k !== id)
                : [...new Set([...p.bookmarks, id])],
            }))
          }
        >
          {marked ? 'Bỏ đánh dấu ôn tập' : 'Đánh dấu ôn tập'}
        </button>
        <Link to="/quizzes">Lịch sử quiz</Link>
      </div>
      <label className="field">
        Ghi chú cá nhân
        <textarea
          value={data.notes[id] ?? ''}
          onBlur={store.flush}
          onChange={(e) => {
            const note = e.target.value
            store.update(
              (p) => ({ ...p, notes: { ...p.notes, [id]: note } }),
              true,
            )
          }}
        />
      </label>
      <small>
        {status === 'unsaved'
          ? 'Chưa lưu trên thiết bị'
          : status === 'pending'
            ? 'Đang lưu…'
            : status === 'saved'
              ? 'Đã lưu trên thiết bị'
              : ''}
      </small>
    </section>
  )
}
