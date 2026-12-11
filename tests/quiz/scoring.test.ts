import { it, expect } from 'vitest'
import { latestAttempts, matches } from '../../src/features/quiz/score'
import { metrics } from '../../src/pages/dashboard/Progress'
import { emptyProgress, type Attempt } from '../../src/services/progress/store'
import type { Manifest } from '../../src/types/content'
import type { Activities } from '../../src/services/content/activities'
it('requires exactly the correct set in any order', () => {
  expect(matches(['a'], ['a', 'c'])).toBe(false)
  expect(matches(['c', 'b', 'a'], ['a', 'c'])).toBe(false)
  expect(matches(['a', 'a'], ['a', 'c'])).toBe(false)
  expect(matches(['c', 'a'], ['a', 'c'])).toBe(true)
})
it('uses only the latest known quizzes for the mean, retains complete attempt history', () => {
  const progress = emptyProgress({ id: 'course', contentVersion: '1' })
  const make = (quizId: string, earned: number, t: number): Attempt => ({
    id: 'attempt-' + t,
    quizId,
    earned,
    total: 5,
    answers: [],
    submittedAt: new Date(t).toISOString(),
    revision: 1,
  })
  progress.attempts = [
    make('a', 4, 2),
    make('a', 2, 1),
    make('b', 3, 3),
    make('old', 5, 4),
  ]
  expect(
    latestAttempts(progress.attempts).find((a) => a.quizId === 'a')?.earned,
  ).toBe(4)
  const m: Manifest = {
    days: [
      { id: 'd09', payload: 'd09', weekId: 'w02', day: 9, title: 'LINQ', kind: 'lesson', minutes: 120, level: 'basic', prereqIds: [], outcomes: [], tags: [] },
      { id: 'd14', payload: null, weekId: 'w02', day: 14, title: 'Ôn tập' },
    ],
    course: { id: 'test', title: 'Test', language: 'vi', defaultTrack: 'kx13-core', contentVersion: '1', outcomes: [], weekIds: [] },
    primers: [],
    weeks: [{ assessmentId: 'd14', number: 2, id: 'w02', title: 'LINQ', dayIds: ['d09', 'd14'], outcomes: [], milestoneId: 'm02' }],
  }
  const a = {
    quizzes: ['a', 'b'].map((id) => ({ id, ownerDayId: 'd09' })),
  } as Activities
  progress.lessons = {
    d09: 'completed',
    d14: 'completed',
    'retired-day': 'completed',
  }
  expect(metrics(m, progress, a)).toMatchObject({
    average: 70,
    completed: 2,
    main: 1,
    review: 1,
    weeks: [{ week: 2, n: 2 }],
  })
  expect(progress.attempts).toHaveLength(4)
})
