import { lessonGroups, readingOrder } from '../services/content/manifest'
import { useEffect, useRef, useState } from 'react'
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import { useStore, useProgress } from '../services/progress/context'
import type { Theme } from '../services/progress/store'
import type { Manifest } from '../types/content'

export function Sidebar({
  m,
  current,
  onSelect,
}: {
  m: Manifest
  current: string
  onSelect?: () => void
}) {
  const active = readingOrder(m).find((d) => d.id === current)
  return (
    <nav aria-label="Danh sách bài học" className="course-list">
      <div className="kicker">Chương trình học</div>
      {lessonGroups(m).map((w) => (
        <details key={w.id} open={w.id === active?.weekId || undefined}>
          <summary>
            <small>{w.number ? 'Tuần ' + String(w.number).padStart(2, '0') : w.label}</small>
            <span>{w.title}</span>
          </summary>
          <ul>
            {w.days
              .map((d) => (
                <li key={d.id}>
                  {d.payload ? (
                    <Link
                      aria-current={d.id === current ? 'page' : undefined}
                      to={'/lesson/' + d.id}
                      onClick={onSelect}
                    >
                      {d.day}. {d.title}
                    </Link>
                  ) : (
                    <span>
                      {d.day}. {d.title}
                      <small>Dự kiến</small>
                    </span>
                  )}
                </li>
              ))}
          </ul>
        </details>
      ))}
    </nav>
  )
}
export function Shell({ m }: { m: Manifest }) {
  const location = useLocation(),
    dialog = useRef<HTMLDialogElement>(null)
  const store = useStore(),
    snapshot = useProgress()
  const { theme, sidebarCollapsed } = snapshot.data.preferences
  const wide = !sidebarCollapsed
  const setTheme = (theme: Theme) =>
    store.update((p) => ({ ...p, preferences: { ...p.preferences, theme } }))
  const id = location.pathname.split('/')[2] ?? ''
  const inLesson = location.pathname.startsWith('/lesson/')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  const navigate = useNavigate()
  const completed = m.days.filter(
    (d) => snapshot.data.lessons[d.id] === 'completed',
  ).length
  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if (
        e.key !== '/' ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        (e.target instanceof HTMLElement &&
          (e.target.isContentEditable ||
            e.target.closest('input,textarea,select,dialog')))
      )
        return
      e.preventDefault()
      navigate('/search')
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [navigate])
  const close = () => dialog.current?.close()
  return (
    <div>
      <a
        className="skip"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        Đến nội dung chính
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/">
            <span className="mark" aria-hidden="true">
              K
            </span>
            Kentico<span className="brand-light">Lab</span>
          </Link>
          <nav aria-label="Điều hướng chính">
            <NavLink end to="/">
              Tổng quan <small>{completed}/56</small>
            </NavLink>
            <NavLink className="desktop-nav" to="/roadmap">
              Lộ trình
            </NavLink>
            <NavLink className="desktop-nav" to="/exercises">
              Bài tập
            </NavLink>
            <NavLink className="desktop-nav" to="/quizzes">
              Quiz
            </NavLink>
            <NavLink className="desktop-nav" to="/projects">
              Dự án
            </NavLink>
            <NavLink className="desktop-nav" to="/knowledge">
              Tra cứu
            </NavLink>
            <NavLink to="/search" aria-keyshortcuts="/">
              Tìm kiếm
            </NavLink>
          </nav>
          <label className="theme">
            <span>Giao diện</span>
            <select
              aria-label="Giao diện"
              value={theme}
              onChange={(e) => setTheme(e.target.value as Theme)}
            >
              <option value="system">Hệ thống</option>
              <option value="light">Sáng</option>
              <option value="dark">Tối</option>
            </select>
          </label>
          <button
            className="menu-button"
            aria-haspopup="dialog"
            onClick={(event) => {
              event.currentTarget.focus()
              dialog.current?.showModal()
            }}
          >
            Mục lục khóa
          </button>
        </div>
      </header>
      {snapshot.status === 'unsaved' && (
        <p className="storage-warning" role="alert">
          Chưa lưu trên thiết bị. Bạn vẫn có thể{' '}
          <Link to="/backup">xuất backup của phiên này</Link>.
        </p>
      )}
      <dialog ref={dialog} aria-label="Chương trình học">
        <div className="dialog-bar">
          <b>Chương trình học</b>
          <button onClick={close}>Đóng</button>
        </div>
        <nav className="drawer-links" aria-label="Công cụ học tập">
          {[
            ['/', 'Tổng quan'],
            ['/exercises', 'Bài tập'],
            ['/quizzes', 'Quiz'],
            ['/projects', 'Dự án'],
            ['/knowledge', 'Tra cứu'],
            ['/backup', 'Sao lưu'],
          ].map(([to, label]) => (
            <Link key={to} to={to} onClick={close}>
              {label}
            </Link>
          ))}
        </nav>
        <Sidebar m={m} current={id} onSelect={close} />
        <Link to="/roadmap" onClick={close}>
          Xem lộ trình
        </Link>
      </dialog>
      <div
        className={
          inLesson ? 'study-layout ' + (wide ? '' : 'folded') : 'shell'
        }
      >
        {inLesson && (
          <aside className="rail">
            <button
              className="fold"
              aria-expanded={wide}
              onClick={() =>
                store.update((p) => ({
                  ...p,
                  preferences: { ...p.preferences, sidebarCollapsed: wide },
                }))
              }
              aria-label={wide ? 'Thu gọn chương trình' : 'Mở chương trình'}
            >
              {wide ? '‹  Thu gọn' : '›'}
            </button>
            {wide && <Sidebar m={m} current={id} />}
          </aside>
        )}
        <main id="main-content" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
