import { useLayoutEffect, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { Heading } from '../content/lesson'
import { useStore } from './context'
import { trackActive } from '../timer/active'

export function useReading(
  id: string,
  headings: Heading[],
  explicit: string | null,
) {
  const store = useStore()
  const { key } = useLocation()
  const [active, mark] = useState(headings[0]?.id)
  useLayoutEffect(() => {
    const saved = store.get().data.current
    const last = saved?.lessonId === id ? saved : undefined
    const anchor = explicit ?? last?.sectionId
    const heading =
      anchor && headings.some((h) => h.id === anchor)
        ? document.getElementById(anchor)
        : null
    const target = heading ?? document.querySelector<HTMLElement>('h1')
    target?.focus({ preventScroll: true })
    const margin = (el: HTMLElement) =>
      parseFloat(getComputedStyle(el).scrollMarginTop) || 0
    if (heading) {
      heading.scrollIntoView()
      if (!explicit && last?.offsetPx) window.scrollBy(0, last.offsetPx)
    } else window.scrollTo(0, !explicit && !anchor ? (last?.offsetPx ?? 0) : 0)
    const position = () => {
      const current = headings
        .map((h) => document.getElementById(h.id))
        .filter(
          (el): el is HTMLElement =>
            !!el && el.getBoundingClientRect().top <= margin(el) + 2,
        )
        .at(-1)
      const sectionId = current?.id
      // scrollIntoView rounds the absolute destination to a device pixel.
      // Rounding the distance instead can add a pixel on every restore.
      const start = current
        ? Math.round(window.scrollY + current.getBoundingClientRect().top - margin(current))
        : 0
      const offsetPx = Math.max(0, Math.round(window.scrollY) - start)
      mark(sectionId ?? headings[0]?.id)
      store.update((p) => {
        if (
          p.current?.lessonId === id &&
          p.current.sectionId === sectionId &&
          p.current.offsetPx === offsetPx &&
          p.lessons[id] &&
          p.lessons[id] !== 'not-started'
        )
          return p
        return {
          ...p,
          current: { lessonId: id, sectionId, offsetPx },
          lessons: {
            ...p.lessons,
            [id]: p.lessons[id] === 'completed' ? 'completed' : 'in-progress',
          },
        }
      }, true)
    }
    const focusedPosition = () => {
      if (document.hasFocus() && !document.hidden) position()
    }
    position()
    window.addEventListener('focus', focusedPosition)
    window.addEventListener('scroll', focusedPosition, { passive: true })
    return () => {
      window.removeEventListener('scroll', focusedPosition)
      window.removeEventListener('focus', focusedPosition)
      store.flush()
    }
  }, [store, id, headings, explicit, key])
  useEffect(
    () =>
      trackActive((s) =>
        store.update((p) => ({
          ...p,
          activeSeconds: {
            ...p.activeSeconds,
            [id]: (p.activeSeconds[id] ?? 0) + s,
          },
        })),
      ),
    [store, id],
  )
  return active
}
