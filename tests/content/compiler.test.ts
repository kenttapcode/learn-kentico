import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mkdir, readFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { compileContent } from '../../scripts/content/compile'
import { progressSchema } from '../../src/types/content'
import { addDay, fixture, get, put } from './fixture'

let f: Awaited<ReturnType<typeof fixture>>
beforeEach(async () => {
  f = await fixture()
})
afterEach(async () => {
  if (
    f &&
    path.dirname(path.resolve(f.root)) === path.resolve(os.tmpdir()) &&
    path.basename(f.root).startsWith('kentico-p2-')
  )
    await rm(f.root, { recursive: true, force: true })
})
async function mutateFile(name: string, change: (s: string) => string) {
  const before = await readFile(path.join(f.root, name), 'utf8')
  const after = change(before)
  expect(after).not.toBe(before)
  await put(f.root, name, after, true)
}
describe('content compiler', () => {
  it('produces deterministic public assets, tokenized code, links and a searchable index', async () => {
    const a = await compileContent(f.root)
    expect(a).toEqual(await compileContent(f.root))
    const manifest = JSON.parse(a.get('content/manifest.json')!)
    expect(manifest.days).toHaveLength(56)
    expect(manifest.days[8].payload).toBe('lessons/d09.json')
    expect(manifest.days[0].payload).toBeNull()
    const payload = JSON.parse(a.get('content/lessons/d09.json')!)
    const block = payload.nodes.find(
      (n: { type: string }) => n.type === 'sample',
    ).block
    expect(block.code).toBe('// IPageRetriever')
    expect(block.lines[0][0].style).toBeDefined()
    const index = a.get('content/search.json')!
    for (const term of [
      'phan trang',
      'IPageRetriever',
      '#/lesson/d09?section=examples',
      '#/exercises?id=ex-d09-0',
      '#/knowledge?id=paging',
    ])
      expect(index).toContain(term)
    for (const term of [
      'private-tail',
      'hidden-solution',
      'private-answer',
      'hidden-hint',
    ])
      expect(index).not.toContain(term)
  })
  it('adds a second lesson and resolves a cross-file heading using only content', async () => {
    await addDay(f.root, 10)
    await mutateFile(f.filename, (s) => s + '\n\n[Ngày sau](day-10.md#summary)')
    const assets = await compileContent(f.root)
    expect(assets.get('content/lessons/d09.json')).toContain(
      '#/lesson/d10?section=summary',
    )
    expect(assets.has('content/lessons/d10.json')).toBe(true)
  })
  it('rejects a knowledge entry that links to a missing lesson heading', async () => {
    await put(f.root, 'content/glossary/broken.json', {
      id: 'broken',
      title: 'Broken entry',
      body: 'Glossary text',
      lessonLinks: [{ lessonId: 'd09', sectionId: 'missing', label: 'D09' }],
    })
    await expect(compileContent(f.root)).rejects.toThrow(
      /glossary\/broken\.json.*lessonLinks.*d09#missing/,
    )
  })
  it.each([
    [
      'cycle',
      (s: string) => s.replace('"prereqIds":[]', '"prereqIds":["d09"]'),
      /prereqIds.*cycle/,
    ],
    [
      'prerequisite',
      (s: string) => s.replace('"prereqIds":[]', '"prereqIds":["missing"]'),
      /prereqIds.*unknown/,
    ],
    [
      'missing anchor',
      (s: string) => s.replace('](#examples)', '](#absent)'),
      /link.*absent/,
    ],
    [
      'missing section',
      (s: string) => s.replace('{#debug}', '{#other}'),
      /heading.*debug/,
    ],
    [
      'undeclared sample',
      (s: string) => s.replace('::sample{id="sample"}', '::sample{id="other"}'),
      /directive.*other/,
    ],
    [
      'raw HTML',
      (s: string) => s + '\n\n<div>test</div>',
      /unsupported node html/,
    ],
  ] as const)(
    'rejects %s with a source diagnostic',
    async (_name, change, message) => {
      await mutateFile(f.filename, change)
      const result = compileContent(f.root)
      await expect(result).rejects.toThrow(message)
      await expect(result).rejects.toThrow('day-09.md')
    },
  )
  it('rejects duplicate registry IDs', async () => {
    const name = 'content/exercises/ex-d09-0.json'
    await put(
      f.root,
      'content/exercises/duplicate.json',
      await get(f.root, name),
    )
    await expect(compileContent(f.root)).rejects.toThrow(
      /exercises.*duplicate ID/,
    )
  })
  it('rejects a question without an answer', async () => {
    await mutateFile('content/quizzes/questions/question-0.json', (s) =>
      s.replace(/"correctIds": \[\s*"a"\s*\]/, '"correctIds":[]'),
    )
    await expect(compileContent(f.root)).rejects.toThrow(
      /question-0.*correctIds/,
    )
  })
  it('rejects CMS samples without a version', async () => {
    const file = 'content/samples/sample.json'
    await put(f.root, file, {
      ...(await get<object>(f.root, file)),
      track: 'kx13-core',
    })
    await expect(compileContent(f.root)).rejects.toThrow(/sample.*version/)
  })
  it.each([
    ['path', 'samples/missing.cs', /path: missing/],
    ['path', 'samples/../docs/private', /inside samples/],
    ['region', 'other', /region: missing/],
  ] as const)(
    'rejects invalid snippet %s=%s',
    async (field, value, message) => {
      const file = 'content/samples/sample.json'
      await put(f.root, file, {
        ...(await get<object>(f.root, file)),
        [field]: value,
      })
      await expect(compileContent(f.root)).rejects.toThrow(message)
    },
  )
  it('rejects edits to questions in an existing revision', async () => {
    await mutateFile('content/quizzes/questions/question-0.json', (s) =>
      s.replace('private-answer', 'new explanation'),
    )
    await expect(compileContent(f.root)).rejects.toThrow(
      /revision.*published snapshot/,
    )
  })
  it('refuses release of a partial corpus', async () => {
    await expect(compileContent(f.root, true)).rejects.toThrow(
      /missing milestone|missing lesson/,
    )
  })
  it('accepts a complete release, with 57 quiz snapshots across 8 milestones', async () => {
    for (let i = 1; i <= 56; i++) if (i !== 9) await addDay(f.root, i)
    for (let i = 1; i <= 8; i++) {
      const id = 'm0' + i,
        folder = 'samples/' + id
      await mkdir(path.join(f.root, folder, 'starter'), { recursive: true })
      await mkdir(path.join(f.root, folder, 'solution'), { recursive: true })
      await put(f.root, 'content/projects/' + id + '.json', {
        id,
        weekId: 'w0' + i,
        ...(i > 1 ? { previousId: 'm0' + (i - 1) } : {}),
        title: id,
        requirements: ['A'],
        stories: ['B'],
        tasks: ['C'],
        starter: folder + '/starter',
        guide: ['D'],
        checklist: [{ id: 'check', criterion: 'E' }],
        referenceSolution: folder + '/solution',
        evidence: ['F'],
      })
    }
    const a = await compileContent(f.root, true)
    expect(
      [...a.keys()].filter((k) => k.startsWith('content/quizzes/history/')),
    ).toHaveLength(57)
  }, 30000)
})
it('validates a v1 progress snapshot', () => {
  const data = {
    schemaVersion: 1,
    courseId: 'corporate-mvc',
    contentVersion: '0.1.0',
    lessons: {},
    exercises: {},
    attempts: [],
    bookmarks: [],
    notes: {},
    activeSeconds: {},
    milestoneChecks: {},
    preferences: { theme: 'system', sidebarCollapsed: false },
  }
  expect(progressSchema.safeParse(data).success).toBe(true)
  expect(progressSchema.safeParse({ ...data, schemaVersion: 2 }).success).toBe(
    false,
  )
})
