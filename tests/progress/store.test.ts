import { describe, it, expect } from 'vitest'
import { ProgressStore, parseProgress } from '../../src/services/progress/store'
import { ActiveClock } from '../../src/services/timer/active'
const course = { id: 'test-course', contentVersion: '1' }
function device() {
  const disk = new Map<string, string>()
  let writable = true
  const storage = () => ({
    getItem: (key: string) => disk.get(key) ?? null,
    setItem: (key: string, v: string) => {
      if (!writable) throw Error('quota')
      disk.set(key, v)
    },
  })
  return {
    disk,
    open: () => new ProgressStore(course, storage),
    block: () => {
      writable = false
    },
    allow: () => {
      writable = true
    },
  }
}
describe('course progress', () => {
  it('round-trips reading position, preferences, UTF-8 code and older content IDs', () => {
    const d = device()
    d.disk.set('kentico-learning:theme', 'dark')
    const s = d.open()
    expect(s.get().data.preferences.theme).toBe('dark')
    s.editExercise(
      'ex09',
      { code: '// Tiếng Việt\nreturn [];', note: 'đã chạy' },
      true,
    )
    s.update((p) => ({
      ...p,
      current: { lessonId: 'd09', sectionId: 'theory', offsetPx: 32 },
      bookmarks: ['old-day'],
      milestoneChecks: { m02: ['check-one'] },
      preferences: { theme: 'light', sidebarCollapsed: true },
    }))
    expect(d.open().get().data).toEqual(s.get().data)
    expect(parseProgress(s.exportBackup(), course.id)).toEqual(s.get().data)
  })
  it('preserves ordinary unsaved edits in memory and retries on recovery', () => {
    const d = device(),
      s = d.open()
    s.editExercise('ex09', { note: 'saved' })
    d.block()
    s.editExercise('ex09', { note: 'new' })
    expect(s.get().status).toBe('unsaved')
    expect(JSON.parse(s.exportBackup()).exercises.ex09.note).toBe('new')
    expect(d.open().get().data.exercises.ex09.note).toBe('saved')
    d.allow()
    s.flush()
    expect(d.open().get().data.exercises.ex09.note).toBe('new')
  })
  it('rebases pending changes across tabs without reverting another exercise', () => {
    const d = device(),
      a = d.open(),
      b = d.open()
    a.editExercise('one', { code: 'x' }, true)
    b.editExercise('two', { code: 'y' })
    a.flush()
    b.sync()
    expect(b.get().data.exercises.one.code).toBe('x')
    expect(a.get().data.exercises.two.code).toBe('y')
  })
  it('protects unreadable disk data and opens with storage access disabled', () => {
    const d = device(),
      key = d.open().key
    d.disk.set(key, 'broken')
    const s = d.open()
    s.editExercise('ex', { code: 'draft' })
    expect(d.disk.get(key)).toBe('broken')
    expect(s.get().status).toBe('unsaved')
    const blocked = new ProgressStore(course, () => {
      throw Error('denied')
    })
    blocked.editExercise('ex', { note: 'saved in RAM' })
    expect(JSON.parse(blocked.exportBackup()).exercises.ex.note).toBe(
      'saved in RAM',
    )
  })
})
it('counts only observed focused intervals, stops after five minutes idle and ignores sleep', () => {
  const clock = new ActiveClock(0, true)
  let seconds = 0
  for (let time = 5000; time <= 310000; time += 5000)
    seconds += clock.tick(time)
  expect(seconds).toBe(300)
  expect(clock.input(311000)).toBe(0)
  expect(clock.switch(313000, false)).toBe(2)
  expect(clock.tick(318000)).toBe(0)
  expect(clock.switch(320000, true)).toBe(0)
  expect(clock.tick(620000)).toBe(0)
  expect(clock.input(621000)).toBe(0)
  expect(clock.tick(622000)).toBe(1)
})
