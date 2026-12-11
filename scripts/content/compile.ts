import { verifyGraph } from './graph'
import {
  compileMarkdown,
  extractSample,
  indexRecord,
  type LinkCheck,
} from './markdown'
import { readCorpus, fail } from './source'
import type { SearchRecord } from '../../src/services/content/search'
import type {
  KnowledgeKind,
  KnowledgeSummary,
  ProjectSummary,
} from '../../src/types/content'
import { archiveLab } from './lab'

const knowledgeKinds: Record<string, KnowledgeKind> = {
  glossary: 'glossary',
  'cheat-sheets': 'cheat-sheet',
  'common-errors': 'common-error',
  'version-guides': 'version-guide',
}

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
  const lessons = [...manifest.primers, ...manifest.days]
  for (const day of lessons) {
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
    const week = manifest.weeks.find((w) => w.id === day.weekId)?.number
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
    const day = lessons.find((d) => d.id === data.lessonId)!
    if (data.review) {
      const { lessonId, sectionId } = data.review
      if (!anchors.get(lessonId)?.has(sectionId) ||
          lessons.findIndex((d) => d.id === lessonId) > lessons.indexOf(day))
        fail(data.id, 'review', 'expected an existing section taught by this lesson')
    }
    search.push({
      day: day.day,
      week: manifest.weeks.find((w) => w.id === day.weekId)?.number,
      ...indexRecord(
        'exercise',
        data.title,
        [data.prompt, data.input ?? '', ...data.acceptance].join(' '),
        '#/exercises?id=' + data.id,
      ),
    })
  }
  const knowledge: KnowledgeSummary[] = []
  for (const { data, file } of c.knowledge.values()) {
    const kind = knowledgeKinds[file.split('/')[0]]
    knowledge.push({ id: data.id, title: data.title, kind })
    for (const { lessonId, sectionId } of data.lessonLinks ?? []) {
      if (!anchors.get(lessonId)?.has(sectionId))
        fail(
          file,
          data.id + '.lessonLinks',
          'missing target ' + lessonId + '#' + sectionId,
        )
    }
    const sampleId = data.sampleId
    if (sampleId) {
      c.samples.require(sampleId, file, data.id + '.sampleId')
      if (
        !data.lessonLinks?.some(({ lessonId }) =>
          c.lessons.get(lessonId)?.data.sampleIds.includes(sampleId),
        )
      )
        fail(
          file,
          data.id + '.sampleId',
          'expected sample from a linked lesson',
        )
    }
    const topics = (data.compatibilityIds ?? []).map((id) =>
      c.compatibility.require(id, file, data.id + '.compatibilityIds'),
    )
    search.push(
      indexRecord(
        kind,
        data.title,
        [
          data.body,
          ...(data.points ?? []),
          ...topics.flatMap(({ topic, variants }) => [
            topic,
            ...variants.map((v) =>
              [v.track, v.runtime, v.package, v.versionRange]
                .filter(Boolean)
                .join(' '),
            ),
          ]),
        ].join(' '),
        '#/knowledge?id=' + data.id,
      ),
    )
  }
  const projects: ProjectSummary[] = []
  for (const week of manifest.weeks) {
    const project = c.projects.get(week.milestoneId)?.data
    if (!project) continue
    const lab = c.lessons.get(week.assessmentId)?.data.lab
    projects.push({
      id: project.id,
      title: project.title,
      assessmentId: week.assessmentId,
      labDirectory: lab?.directory,
    })
  }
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
  })
  emit('manifest', manifest)
  emit('knowledge-index', knowledge)
  emit('project-index', projects)
  emit('catalog', catalog)
  emit('search', search)
  return assets
}
