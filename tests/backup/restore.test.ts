import { it, expect } from 'vitest'
import { ProgressStore } from '../../src/services/progress/store'
const course = { id: 'kentico', contentVersion: '1' }
it('rejects invalid restores without mutating the current snapshot or persisted bytes', () => {
  let raw = '',
    blocked = false
  const s = new ProgressStore(course, () => ({
    getItem: () => raw || null,
    setItem: (_, v) => {
      if (blocked) throw Error('quota')
      raw = v
    },
  }))
  s.editExercise('a', { note: 'gốc' })
  const saved = raw,
    p = s.get().data,
    before = s.exportBackup()
  for (const invalid of [
    '{',
    'null',
    JSON.stringify({ ...p, courseId: 'other' }),
    JSON.stringify({ ...p, schemaVersion: 2 }),
    JSON.stringify({ ...p, schemaVersion: 0 }),
    JSON.stringify({ ...p, activeSeconds: { d09: -1 } }),
  ]) {
    expect(() => s.importBackup(invalid)).toThrow()
    expect(raw).toBe(saved)
    expect(s.exportBackup()).toBe(before)
  }
  const replacement = JSON.stringify({ ...p, notes: { d09: 'đã nhập' } })
  blocked = true
  expect(() => s.importBackup(replacement)).toThrow(/Không thể ghi/)
  expect(raw).toBe(saved)
  expect(s.exportBackup()).toBe(before)
  blocked = false
  s.importBackup(replacement)
  expect(JSON.parse(raw)).toEqual(s.get().data)
  expect(s.get().data.notes.d09).toBe('đã nhập')
})
