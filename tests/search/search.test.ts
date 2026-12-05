import { it, expect } from 'vitest'
import { compileContent } from '../../scripts/content/compile'
import { search, type SearchRecord } from '../../src/services/content/search'
import path from 'node:path'
it('indexes actual lesson sections, code, exercises and identifiers at navigable URLs', async () => {
  const assets = await compileContent(path.resolve('.'))
  const records: SearchRecord[] = JSON.parse(assets.get('content/search.json')!)
  expect(search(records, ' phan trang ').map((r) => r.route)).toContain(
    '#/lesson/d09?section=summary',
  )
  expect(search(records, 'ipageretriever')[0].route).toBe(
    '#/knowledge?id=ipageretriever',
  )
  const entry = JSON.parse(assets.get('content/knowledge/ipageretriever.json')!)
  expect(entry.lessonLinks).toContainEqual(
    expect.objectContaining({ lessonId: 'd33', sectionId: 'examples' }),
  )
  expect(search(records, 'Skip/Take').map((r) => r.route)).toContain(
    '#/knowledge?id=linq',
  )
  expect(search(records, '13.0.197').map((r) => r.route)).toContain(
    '#/knowledge?id=kentico-versions',
  )
  const sheet = JSON.parse(assets.get('content/knowledge/linq.json')!)
  const sample = JSON.parse(
    assets.get('content/samples/' + sheet.sampleId + '.json')!,
  )
  const lesson = JSON.parse(assets.get('content/lessons/d09.json')!)
  expect(lesson.nodes).toContainEqual(
    expect.objectContaining({
      type: 'sample',
      id: sheet.sampleId,
      block: expect.objectContaining({ code: sample.code }),
    }),
  )
  expect(
    search(records, '.Where(article').some((r) =>
      r.route.includes('?section=examples'),
    ),
  ).toBe(true)
  expect(search(records, 'Lọc ID')[0].route).toBe('#/exercises?id=ex09-ids')
  expect(search(records, '  ')).toEqual([])
})
