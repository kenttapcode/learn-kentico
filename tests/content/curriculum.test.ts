import path from 'node:path'
import { expect, it } from 'vitest'
import { readCorpus } from '../../scripts/content/source'

it('accounts for all teaching time, assessments and source evidence in the published course', async () => {
  const corpus = await readCorpus(path.resolve('.'))
  const days = Array.from(corpus.lessons.values(), ({ data }) => data)
  const lessons = days.filter((day) => day.kind === 'lesson')
  const reviews = days.filter((day) => day.kind === 'review')
  const finals = days.filter((day) => day.kind === 'final')

  expect(lessons).toHaveLength(48)
  expect(reviews).toHaveLength(7)
  expect(finals).toHaveLength(1)
  expect(lessons.every((day) => day.minutes === 120)).toBe(true)
  expect(reviews.every((day) => day.minutes === 90)).toBe(true)
  expect(finals[0]).toMatchObject({ id: 'd56', minutes: 120, quizId: 'quiz56' })
  expect(corpus.lessons.get('d55')?.data).toMatchObject({
    quizId: 'quiz55',
    extraQuizIds: ['quiz-week08'],
  })
  expect(corpus.projects.size).toBe(8)

  for (const day of days) {
    for (const source of day.sources) {
      expect(new URL(source.url).protocol, day.id).toBe('https:')
    }
  }
  for (const { data: sample } of corpus.samples.values()) {
    if (sample.track !== 'kx13-core') continue
    expect(sample.checks, sample.id).toContainEqual(
      expect.objectContaining({ kind: 'instance' }),
    )
  }
})
