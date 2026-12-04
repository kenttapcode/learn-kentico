import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import type { Course } from '../../types/content'
import { ProgressStore } from './store'
const Context = createContext<ProgressStore | null>(null)
export function ProgressProvider({
  course,
  children,
}: {
  course: Course
  children: ReactNode
}) {
  const [store] = useState(
    () => new ProgressStore(course, () => window.localStorage),
  )
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === store.key || event.key === null) store.sync()
    }
    const hidden = () => {
      if (document.hidden) store.flush()
    }
    window.addEventListener('storage', sync)
    window.addEventListener('pagehide', store.flush)
    window.addEventListener('blur', store.flush)
    document.addEventListener('visibilitychange', hidden)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('pagehide', store.flush)
      window.removeEventListener('blur', store.flush)
      document.removeEventListener('visibilitychange', hidden)
      store.flush()
    }
  }, [store])
  return <Context.Provider value={store}>{children}</Context.Provider>
}
export function useStore() {
  const store = useContext(Context)
  if (!store) throw Error('Missing ProgressProvider')
  return store
}
export function useProgress() {
  const store = useStore()
  return useSyncExternalStore(store.subscribe, store.get)
}
export const statuses = {
  'not-started': 'Chưa học',
  'in-progress': 'Đang học',
  completed: 'Đã hoàn thành',
} as const
