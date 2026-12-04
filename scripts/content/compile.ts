import { verifyGraph } from './graph'
import {
  compileMarkdown,
  extractSample,
  indexRecord,
  type LinkCheck,
} from './markdown'
import { readCorpus, fail } from './source'
import type { SearchRecord } from '../../src/services/content/search'
import { archiveLab } from './lab'

/** Validate the complete graph before giving any artifacts to Vite. */
export async function compileContent(
  root: string,
  release = false,
  emitBinary?: (file: string, bytes: Uint8Array) => void,
) {
  const c = await readCorpus(root)
  const manifest = await verifyGraph(c, release)
  const assets = new Map<string, string>()
  function emit(name: string, value: unknown) {
    assets.set(
      'content/' + name + '.json',
      JSON.stringify(value, null, 2) + '\n',
    )
  }
  const snippets = new Map<string, string>()
  for (const [id, { data: s, file }] of c.samples)
    snippets.set(id, await extractSample(root, s, file))
  const links: LinkCheck[] = [],
    search: SearchRecord[] = []
  const anchors = new Map<string, Set<string>>()
  for (const day of manifest.days) {
    const lesson = c.lessons.get(day.id)?.data
    if (!lesson) continue
    if (lesson.lab) {
      const bytes = await archiveLab(
        root,
        lesson.lab,
        c.lessons.get(day.id)!.file,
      )
      emitBinary?.('content/labs/' + day.id + '.zip', bytes)
    }
    const result = await compileMarkdown(c, lesson, snippets, links)
    anchors.set(day.id, result.anchors)
    const week = manifest.weeks.find((w) => w.id === day.weekId)!.number
    search.push(...result.search.map((row) => ({ ...row, day: day.day, week })))
    emit('lessons/' + day.id, { lesson, nodes: result.nodes })
  }
  for (const link of links) {
    const target = anchors.get(link.lesson)
    if (!target || (link.section && !target.has(link.section)))
      fail(
        link.file,
        'link',
        'missing target ' + link.lesson + '#' + (link.section ?? ''),
      )
  }
  for (const { data } of c.exercises.values()) {
    const day = manifest.days.find((d) => d.id === data.lessonId)!
    search.push({
      day: day.day,
      week: manifest.weeks.find((w) => w.id === day.weekId)!.number,
      ...indexRecord(
        'exercise',
        data.title,
        [data.prompt, data.input ?? '', ...data.acceptance].join(' '),
        '#/exercises?id=' + data.id,
      ),
    })
  }
  for (const { data, file } of c.knowledge.values())
    search.push(
      indexRecord(
        file.startsWith('glossary/') ? 'glossary' : 'cheat-sheet',
        data.title,
        data.body,
        '#/knowledge?id=' + data.id,
      ),
    )
  const registry = [
    ['exercises', c.exercises],
    ['quizzes', c.quizzes],
    ['questions', c.questions],
    ['projects', c.projects],
    ['compatibility', c.compatibility],
    ['samples', c.samples],
    ['knowledge', c.knowledge],
  ] as const
  const catalog: Record<string, string[]> = {}
  for (const [name, records] of registry) {
    catalog[name] = [...records.keys()].sort()
    for (const [id, { data }] of records)
      emit(
        name + '/' + id,
        name === 'samples' ? { ...data, code: snippets.get(id) } : data,
      )
  }
  for (const [key, snapshot] of c.history)
    emit('quizzes/history/' + key, snapshot)
  emit('activities', {
    exercises: [...c.exercises.values()].map(
      ({ data: { id, title, lessonId, level } }) => ({
        id,
        title,
        lessonId,
        level,
      }),
    ),
    quizzes: [...c.quizzes.values()].map(
      ({ data: { id, title, ownerDayId, scope } }) => ({
        id,
        title,
        ownerDayId,
        scope,
      }),
    ),
    knowledgeIds: [...c.knowledge.keys()].sort(),
  })
  emit('manifest', manifest)
  emit('catalog', catalog)
  emit('search', search)
  return assets
}
