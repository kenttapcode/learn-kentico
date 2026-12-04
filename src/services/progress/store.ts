import {
  progressSchema,
  type Course,
  type UserProgress,
} from '../../types/content'
export type Attempt = UserProgress['attempts'][number]
export type ExerciseState = UserProgress['exercises'][string]
export type Theme = UserProgress['preferences']['theme']
type Adapter = Pick<Storage, 'getItem' | 'setItem'>
type Change = (data: UserProgress) => UserProgress
type Snapshot = {
  data: UserProgress
  status: 'ready' | 'pending' | 'saved' | 'unsaved'
  reason?: string
}
export const initialExercise: ExerciseState = {
  status: 'not-started',
  note: '',
  code: '',
}

export function emptyProgress(
  course: Pick<Course, 'id' | 'contentVersion'>,
  theme: Theme = 'system',
): UserProgress {
  return {
    schemaVersion: 1,
    courseId: course.id,
    contentVersion: course.contentVersion,
    lessons: {},
    exercises: {},
    attempts: [],
    bookmarks: [],
    notes: {},
    activeSeconds: {},
    milestoneChecks: {},
    preferences: { theme, sidebarCollapsed: false },
  }
}
export function parseProgress(raw: string, courseId: string): UserProgress {
  let value
  try {
    value = JSON.parse(raw)
  } catch {
    throw new Error('Tệp không phải JSON hợp lệ.')
  }
  if (value?.schemaVersion !== 1)
    throw new Error('Phiên bản backup chưa được hỗ trợ.')
  if (value.courseId !== courseId)
    throw new Error('Backup thuộc khóa học khác.')
  const result = progressSchema.safeParse(value)
  if (!result.success)
    throw new Error(
      'Dữ liệu không hợp lệ tại ' + result.error.issues[0].path.join('.') + '.',
    )
  const data = result.data
  if (
    new Set(data.attempts.map((a) => a.id)).size !== data.attempts.length ||
    data.attempts.some(
      (a) =>
        a.total !== a.answers.length ||
        a.earned !== a.answers.filter((r) => r.correct).length ||
        new Set(a.answers.map((r) => r.questionId)).size !== a.total ||
        a.answers.some((r) => !r.selectedIds.length),
    )
  )
    throw new Error('Lịch sử quiz có điểm, số câu hoặc ID không hợp lệ.')
  return data
}
export class ProgressStore {
  readonly key: string
  private state: Snapshot
  private raw: string | null = null
  private pending: Change[] = []
  private alarm: ReturnType<typeof setTimeout> | undefined
  private listeners = new Set<() => void>()
  constructor(
    readonly course: Pick<Course, 'id' | 'contentVersion'>,
    private storage: () => Adapter,
  ) {
    this.key = 'kentico-learning:' + course.id
    this.state = { data: emptyProgress(course), status: 'ready' }
    try {
      const db = storage()
      this.raw = db.getItem(this.key)
      if (this.raw !== null)
        this.state = {
          data: parseProgress(this.raw, course.id),
          status: 'saved',
        }
      else {
        const theme = db.getItem('kentico-learning:theme')
        if (theme === 'light' || theme === 'dark')
          this.state.data.preferences.theme = theme
      }
    } catch (e) {
      this.state = { ...this.state, status: 'unsaved', reason: String(e) }
    }
  }
  get = () => this.state
  subscribe = (fn: () => void) => {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }
  private publish(state: Snapshot) {
    this.state = state
    this.listeners.forEach((fn) => fn())
  }
  update(change: Change, defer = false) {
    const data = change(this.state.data)
    if (data === this.state.data) return
    this.pending.push(change)
    this.publish({
      ...this.state,
      data,
      status: this.state.status === 'unsaved' ? 'unsaved' : 'pending',
    })
    if (defer) {
      clearTimeout(this.alarm)
      this.alarm = setTimeout(this.flush, 250)
    } else this.flush()
  }
  flush = () => {
    clearTimeout(this.alarm)
    if (!this.pending.length) return
    try {
      const db = this.storage(),
        disk = db.getItem(this.key)
      // Parse even the initial disk value before replacing it. Protect corrupt or newer backups.
      let data = this.state.data
      if (
        disk !== this.raw ||
        (this.state.status === 'unsaved' && disk !== null)
      ) {
        const base =
          disk === null
            ? emptyProgress(this.course)
            : parseProgress(disk, this.course.id)
        data = this.pending.reduce((s, apply) => apply(s), base)
      }
      data = { ...data, contentVersion: this.course.contentVersion }
      const raw = JSON.stringify(data)
      db.setItem(this.key, raw)
      this.raw = raw
      this.pending = []
      this.publish({ data, status: 'saved' })
    } catch (e) {
      this.publish({ ...this.state, status: 'unsaved', reason: String(e) })
    }
  }
  sync = () => {
    if (this.pending.length) {
      this.flush()
      return
    }
    try {
      const raw = this.storage().getItem(this.key)
      if (raw === this.raw) return
      const data =
        raw === null
          ? emptyProgress(this.course)
          : parseProgress(raw, this.course.id)
      this.raw = raw
      this.publish({ data, status: 'saved' })
    } catch (e) {
      this.publish({ ...this.state, status: 'unsaved', reason: String(e) })
    }
  }
  importBackup(raw: string) {
    const data = parseProgress(raw, this.course.id)
    const serialized = JSON.stringify(data)
    try {
      this.storage().setItem(this.key, serialized)
    } catch {
      throw new Error(
        'Không thể ghi backup trên thiết bị. Tiến độ hiện tại vẫn được giữ.',
      )
    }
    clearTimeout(this.alarm)
    this.pending = []
    this.raw = serialized
    this.publish({ data, status: 'saved' })
  }
  exportBackup = () => JSON.stringify(this.state.data, null, 2)
  editExercise(id: string, patch: Partial<ExerciseState>, defer = false) {
    this.update(
      (p) => ({
        ...p,
        exercises: {
          ...p.exercises,
          [id]: { ...initialExercise, ...p.exercises[id], ...patch },
        },
      }),
      defer,
    )
  }
}
