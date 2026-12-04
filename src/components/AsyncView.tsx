import { useEffect, useState, type ReactNode } from 'react'
export function AsyncView<T>({
  load,
  children,
}: {
  load: (signal: AbortSignal) => Promise<T>
  children: (data: T) => ReactNode
}) {
  const [state, set] = useState<{ value: T } | { error: boolean }>()
  const [attempt, retry] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    set(undefined)
    load(controller.signal)
      .then((value) => {
        if (!controller.signal.aborted) set({ value })
      })
      .catch(() => {
        if (!controller.signal.aborted) set({ error: true })
      })
    return () => controller.abort()
  }, [load, attempt])
  if (!state)
    return (
      <p className="notice" role="status">
        Đang tải nội dung…
      </p>
    )
  if ('error' in state)
    return (
      <p className="notice" role="alert">
        Chưa tải được nội dung.{' '}
        <button onClick={() => retry((n) => n + 1)}>Thử lại</button>
      </p>
    )
  return children(state.value)
}
