import { stat } from 'node:fs/promises'
import { lessonQuizzes, type Manifest } from '../../src/types/content'
import { fail, samplePath, type Corpus } from './source'

export async function verifyGraph(
  c: Corpus,
  release: boolean,
): Promise<Manifest> {
  const weeks = c.course.weekIds.map((id) =>
    c.weeks.require(id, 'course.json', 'weekIds'),
  )
  if (weeks.length !== 8 || c.weeks.size !== 8)
    fail('course.json', 'weekIds', 'expected eight weeks')
  const days: Manifest['days'] = []
  const owners = new Map<string, string>()
  const milestones = new Set<string>()
  for (const [i, w] of weeks.entries()) {
    const file = c.weeks.get(w.id)!.file
    const weekDir = 'week-' + String(i + 1).padStart(2, '0')
    if (
      w.number !== i + 1 ||
      file !== weekDir + '/week.json' ||
      w.dayIds.length !== 7 ||
      w.assessmentId !== w.dayIds[6]
    )
      fail(
        file,
        w.id,
        'expected ordered week with seven days and assessment last',
      )
    if (milestones.has(w.milestoneId))
      fail(file, 'milestoneId', 'duplicate milestone ' + w.milestoneId)
    milestones.add(w.milestoneId)
    for (const id of Object.keys(w.plannedTitles ?? {}))
      if (!w.dayIds.includes(id) || c.lessons.has(id))
        fail(file, 'plannedTitles', 'unexpected planned title ' + id)
    const project = c.projects.get(w.milestoneId)
    if (release && !project)
      fail(file, 'milestoneId', 'missing milestone ' + w.milestoneId)
    if (project) {
      const p = project.data
      if (p.weekId !== w.id || p.previousId !== weeks[i - 1]?.milestoneId)
        fail(project.file, p.id, 'invalid milestone chain')
      if (
        new Set(p.checklist.map((item) => item.id)).size !== p.checklist.length
      )
        fail(project.file, 'checklist', 'duplicate ID')
      const lab = c.lessons.get(w.assessmentId)?.data.lab
      const files = lab?.files.map((name) => lab.directory + '/' + name) ?? []
      for (const key of ['starter', 'referenceSolution'] as const) {
        const location = p[key]
        const target = await samplePath(c.root, location, project.file)
        if (!(await stat(target)).isDirectory())
          fail(project.file, p.id, 'expected directory ' + location)
        if (lab && !files.some((name) => name.startsWith(location + '/')))
          fail(
            project.file,
            key,
            'directory is missing from the assessment ZIP: ' + location,
          )
      }
      for (const item of p.checklist) {
        if (item.lessonId && c.lessons.get(item.lessonId)?.data.weekId !== w.id)
          fail(
            project.file,
            'checklist.' + item.id,
            'lesson outside the milestone: ' + item.lessonId,
          )
        if (item.source && !files.includes(item.source))
          fail(
            project.file,
            'checklist.' + item.id,
            'source is missing from the assessment ZIP: ' + item.source,
          )
      }
    }
    for (const [j, id] of w.dayIds.entries()) {
      const day = i * 7 + j + 1
      if (owners.has(id)) fail(file, 'dayIds', 'duplicate day ' + id)
      owners.set(id, w.id)
      const record = c.lessons.get(id)
      if (!record && (release || !w.plannedTitles?.[id]))
        fail(file, id, 'missing lesson or planned title')
      if (record) {
        const l = record.data
        const kind = day === 56 ? 'final' : j === 6 ? 'review' : 'lesson'
        if (
          record.file !==
            weekDir + '/day-' + String(day).padStart(2, '0') + '.md' ||
          l.weekId !== w.id ||
          l.day !== day ||
          l.kind !== kind
        )
          fail(record.file, id, 'week, day or kind differs from schedule')
        const { title, minutes, level, prereqIds, outcomes, tags } = l
        days.push({
          id,
          weekId: w.id,
          day,
          title,
          kind,
          minutes,
          level,
          prereqIds,
          outcomes,
          tags,
          payload: 'lessons/' + id + '.json',
        })
      } else {
        days.push({
          id,
          weekId: w.id,
          day,
          title: w.plannedTitles![id],
          payload: null,
        })
      }
    }
  }
  const primers = (c.course.primerIds ?? []).map((id, index) => {
    const lesson = c.lessons.require(id, 'course.json', 'primerIds')
    if (lesson.kind !== 'primer' || lesson.day !== index + 1 ||
        c.lessons.get(id)!.file !== 'primers/' + id + '.md' || owners.has(id))
      fail('course.json', id, 'invalid primer order, file or ID')
    owners.set(id, 'intro')
    const { weekId, day, kind, title, minutes, level, prereqIds, outcomes, tags } = lesson
    return { id, weekId, day, kind, title, minutes, level, prereqIds, outcomes, tags, payload: 'lessons/' + id + '.json' }
  })
  for (const { data: p, file } of c.projects.values())
    if (!milestones.has(p.id)) fail(file, p.id, 'unlisted milestone')
  const usedExercises = new Set<string>(),
    usedQuizzes = new Set<string>()
  for (const { data: l, file } of c.lessons.values()) {
    if (!owners.has(l.id)) fail(file, l.id, 'unlisted lesson')
    for (const id of l.prereqIds)
      if (!owners.has(id)) fail(file, 'prereqIds', 'unknown ' + id)
    for (const id of l.sampleIds) c.samples.require(id, file, 'sampleIds')
    for (const id of l.compatibilityIds)
      c.compatibility.require(id, file, 'compatibilityIds')
    const exercises = l.exerciseIds.map((id) => {
      const ex = c.exercises.require(id, file, 'exerciseIds')
      if (ex.lessonId !== l.id) fail(file, 'exerciseIds', 'wrong owner ' + id)
      usedExercises.add(id)
      if (ex.starterSampleId)
        c.samples.require(
          ex.starterSampleId,
          c.exercises.get(id)!.file,
          'starterSampleId',
        )
      return ex
    })
    if (
      l.kind === 'lesson' &&
      (exercises.length > 4 || exercises.filter((e) => !e.optional).length < 2)
    )
      fail(file, 'exerciseIds', 'expected 2–4 exercises including two required')
    const quizIds = lessonQuizzes(l)
    for (const [i, id] of quizIds.entries()) {
      const q = c.quizzes.require(id, file, 'quizId')
      const scope = i > 0 ? 'week' : l.kind === 'review' ? 'week' : l.kind
      if (
        usedQuizzes.has(id) ||
        q.ownerDayId !== l.id ||
        q.scope !== scope ||
        (i > 0 && (l.day !== 55 || i !== 1))
      )
        fail(file, 'quizId', 'wrong quiz owner, scope or duplicate ' + id)
      usedQuizzes.add(id)
      const qfile = c.quizzes.get(id)!.file
      if (
        q.scope === 'lesson' &&
        (q.questionIds.length < 5 || q.questionIds.length > 10)
      )
        fail(qfile, 'questionIds', 'expected 5–10 questions')
      const questions = q.questionIds.map((k) =>
        c.questions.require(k, qfile, 'questionIds'),
      )
      const archive = c.history.get(id + '/r' + q.revision)
      if (release && !archive)
        fail(qfile, 'revision', 'missing published quiz snapshot')
      if (
        archive &&
        JSON.stringify(archive) !== JSON.stringify({ quiz: q, questions })
      )
        fail(qfile, 'revision', 'content differs from published snapshot')
    }
    if (release && l.day === 55 && quizIds.length !== 2)
      fail(file, 'extraQuizIds', 'missing week 8 assessment')
  }
  for (const { data, file } of c.exercises.values())
    if (!usedExercises.has(data.id))
      fail(file, 'lessonId', 'unreferenced exercise')
  for (const { data, file } of c.quizzes.values())
    if (!usedQuizzes.has(data.id)) fail(file, 'ownerDayId', 'unreferenced quiz')
  const visiting = new Set<string>(),
    done = new Set<string>()
  function visit(id: string) {
    const l = c.lessons.get(id)
    if (!l || done.has(id)) return
    if (visiting.has(id)) fail(l.file, 'prereqIds', 'cycle at ' + id)
    visiting.add(id)
    l.data.prereqIds.forEach(visit)
    visiting.delete(id)
    done.add(id)
  }
  c.lessons.forEach(({ data }) => visit(data.id))
  return { course: c.course, weeks, days, primers }
}
