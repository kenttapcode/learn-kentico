import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { requiredSections } from '../../scripts/content/markdown'
import type { Lesson, Week } from '../../src/types/content'

export async function put(
  root: string,
  name: string,
  value: unknown,
  raw = false,
) {
  const full = path.join(root, name)
  await mkdir(path.dirname(full), { recursive: true })
  await writeFile(full, raw ? String(value) : JSON.stringify(value, null, 2))
}
export async function get<T>(root: string, name: string): Promise<T> {
  return JSON.parse(await readFile(path.join(root, name), 'utf8')) as T
}
export const proof = { kind: 'docs', status: 'not-run', detail: 'Test fixture' }
export const source = {
  title: 'LINQ',
  url: 'https://learn.microsoft.com/en-us/dotnet/csharp/linq/',
  checkedOn: '2026-12-04',
}

// Synthetic records exercise the compiler, always outside the published corpus.
export async function addDay(root: string, day: number) {
  const n = String(day).padStart(2, '0'),
    id = 'd' + n,
    week = Math.ceil(day / 7)
  const folder = 'content/week-' + String(week).padStart(2, '0')
  const w = await get<Week>(root, folder + '/week.json')
  delete w.plannedTitles![id]
  await put(root, folder + '/week.json', w)
  const kind = day === 56 ? 'final' : day % 7 === 0 ? 'review' : 'lesson'
  const l: Lesson = {
    id,
    day,
    weekId: w.id,
    kind,
    title: 'Fixture ' + id,
    minutes: 120,
    level: 'basic',
    outcomes: ['Read query'],
    prereqIds: [],
    tags: ['linq'],
    sources: [source],
    sampleIds: ['sample'],
    compatibilityIds: [],
    exerciseIds: [],
    quizId: 'q-' + id,
    ...(day === 55 ? { extraQuizIds: ['q-w08'] } : {}),
  }
  for (let j = 0; j < 2; j++) {
    const key = 'ex-' + id + '-' + j
    l.exerciseIds.push(key)
    await put(root, 'content/exercises/' + key + '.json', {
      id: key,
      lessonId: id,
      title: 'Phân trang',
      level: 'basic',
      optional: false,
      prompt: 'Find published IDs',
      acceptance: ['Stable IDs'],
      hint: 'hidden-hint',
      solution: 'hidden-solution',
      explanation: 'private-explanation',
      commonMistakes: ['Ordering'],
    })
  }
  const questions = Array.from({ length: 5 }, (_, i) => ({
    id: 'question-' + i,
    kind: 'single',
    prompt: 'Question ' + i,
    choices: [
      { id: 'a', text: 'Keep', why: 'Keep items' },
      { id: 'b', text: 'Drop', why: 'Drop items' },
    ],
    correctIds: ['a'],
    explanation: 'private-answer',
  }))
  for (const q of questions)
    await put(root, 'content/quizzes/questions/' + q.id + '.json', q)
  for (const [i, key] of [l.quizId, ...(l.extraQuizIds ?? [])].entries()) {
    const quiz = {
      id: key,
      title: 'Fixture quiz',
      scope: i || kind === 'review' ? 'week' : kind,
      ownerDayId: id,
      revision: 1,
      questionIds: questions.map((q) => q.id),
    }
    await put(root, 'content/quizzes/' + key + '.json', quiz)
    await put(root, 'content/quizzes/history/' + key + '/r1.json', {
      quiz,
      questions,
    })
  }
  const body = requiredSections
    .map((s) => {
      let text = 'Nội dung kiểm thử.'
      if (s === 'theory') text = '[Xem ví dụ](#examples) về phân trang.'
      if (s === 'examples') text = '::sample{id="sample"}'
      if (s === 'exercises')
        text = l.exerciseIds
          .map((key) => '::exercise{id="' + key + '"}')
          .join('\n\n')
      if (s === 'quiz')
        text = [l.quizId, ...(l.extraQuizIds ?? [])]
          .map((key) => '::quiz{id="' + key + '"}')
          .join('\n\n')
      return '## ' + s + ' {#' + s + '}\n\n' + text
    })
    .join('\n\n')
  const filename = folder + '/day-' + n + '.md'
  await put(
    root,
    filename,
    '---\n' + JSON.stringify(l) + '\n---\n' + body,
    true,
  )
  return { filename, l }
}
export async function fixture() {
  const root = await mkdtemp(path.join(os.tmpdir(), 'kentico-p2-'))
  // Construct a stable test calendar independently of future lesson authoring.
  await put(root, 'content/course.json', {
    id: 'fixture',
    contentVersion: '1',
    language: 'vi',
    title: 'Fixture course',
    defaultTrack: 'kx13-core',
    outcomes: ['Test'],
    weekIds: Array.from({ length: 8 }, (_, i) => 'w0' + (i + 1)),
  })
  for (let i = 1; i <= 8; i++) {
    const dayIds = Array.from(
      { length: 7 },
      (_, j) => 'd' + String((i - 1) * 7 + j + 1).padStart(2, '0'),
    )
    await put(root, 'content/week-0' + i + '/week.json', {
      id: 'w0' + i,
      number: i,
      title: 'Week ' + i,
      outcomes: ['Test'],
      dayIds,
      assessmentId: dayIds[6],
      milestoneId: 'm0' + i,
      plannedTitles: Object.fromEntries(dayIds.map((id) => [id, id])),
    })
  }
  await put(root, 'content/samples/sample.json', {
    id: 'sample',
    language: 'csharp',
    path: 'samples/Article.cs',
    region: 'listing',
    runtime: 'net10.0',
    command: 'dotnet run',
    expected: 'Article',
    dependencies: [],
    sources: [source],
    checks: [proof],
  })
  await put(
    root,
    'samples/Article.cs',
    '#region listing\n// IPageRetriever\n#endregion\n// private-tail',
    true,
  )
  await put(root, 'content/glossary/paging.json', {
    id: 'paging',
    title: 'Phân trang',
    body: 'Skip và Take',
  })
  return { root, ...(await addDay(root, 9)) }
}
