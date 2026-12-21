import { asset } from '../services/content/lesson'
import { courseLabPath } from '../types/content'

export function CourseLabs({ folder }: { folder?: string }) {
  return (
    <div className="lab-actions">
      {folder ? (
        <span>
          Mở terminal trong thư mục <code>{folder}/</code>. Chỉ cần giải nén một lần cho cả khóa.
        </span>
      ) : (
        <span>
          Giải nén một lần. Mỗi bài có thư mục riêng, từ <code>cs01/</code> đến <code>d56/</code>.
        </span>
      )}
      <a className={folder ? undefined : 'primary'} href={asset(courseLabPath)} download>
        Tải ZIP cả khóa <span aria-hidden="true">↓</span>
      </a>
    </div>
  )
}
