import { readFile, readdir, realpath } from 'node:fs/promises'
import path from 'node:path'
import { parseDocument } from 'yaml'
import { z } from 'zod'
import * as schema from '../../src/types/content'

export function fail(file: string, field: string, detail: string): never {
  throw new Error(`${file}: ${field}: ${detail}`)
}
export function validate<T>(
  shape: z.ZodType<T>,
  data: unknown,
  file: string,
): T {
  const parsed = shape.safeParse(data)
  if (parsed.success) return parsed.data
  const label =
    data && typeof data === 'object' && 'id' in data ? String(data.id) : ''
  return fail(
    file,
    label,
    parsed.error.issues
      .map((i) => i.path.join('.') + ' ' + i.message)
      .join('; '),
  )
}
async function list(root: string, dir = ''): Promise<string[]> {
  const entries = await readdir(path.join(root, dir), { withFileTypes: true })
  const names: string[] = []
  for (const entry of entries) {
    const name = path.posix.join(dir, entry.name)
    if (entry.isDirectory()) names.push(...(await list(root, name)))
    else if (entry.isFile()) names.push(name)
    else fail(name, 'source', 'expected regular file or directory')
  }
  return names.sort()
}
async function json(root: string, file: string): Promise<unknown> {
  const raw = await readFile(path.join(root, file), 'utf8')
  try {
    return JSON.parse(raw)
  } catch (e) {
    return fail(file, 'JSON', String(e))
  }
}
export type RecordOf<T> = { file: string; data: T }
export class Registry<T extends { id: string }> extends Map<
  string,
  RecordOf<T>
> {
  add(file: string, data: T) {
    if (this.has(data.id))
      fail(file, data.id, 'duplicate ID, also in ' + this.get(data.id)!.file)
    this.set(data.id, { file, data })
  }
  require(id: string, from: string, field: string): T {
    return this.get(id)?.data ?? fail(from, field, 'unknown ID ' + id)
  }
}
export async function readCorpus(root: string) {
  const content = path.join(root, 'content')
  const names = await list(content)
  const read = new Set(['course.json'])
  async function collect<T extends { id: string }>(
    pattern: RegExp,
    shape: z.ZodType<T>,
  ) {
    const out = new Registry<T>()
    for (const file of names.filter((n) => pattern.test(n))) {
      read.add(file)
      out.add(file, validate(shape, await json(content, file), file))
    }
    return out
  }
  const course = validate(
    schema.courseSchema,
    await json(content, 'course.json'),
    'course.json',
  )
  const weeks = await collect(/^week-\d+\/week\.json$/, schema.weekSchema)
  const exercises = await collect(
    /^exercises\/[^/]+\.json$/,
    schema.exerciseSchema,
  )
  const quizzes = await collect(/^quizzes\/[^/]+\.json$/, schema.quizSchema)
  const questions = await collect(
    /^quizzes\/questions\/[^/]+\.json$/,
    schema.questionSchema,
  )
  const samples = await collect(/^samples\/[^/]+\.json$/, schema.sampleSchema)
  const compatibility = await collect(
    /^compatibility\/[^/]+\.json$/,
    schema.compatibilitySchema,
  )
  const projects = await collect(
    /^projects\/[^/]+\.json$/,
    schema.milestoneSchema,
  )
  const knowledge = await collect(
    /^(?:glossary|cheat-sheets|common-errors|version-guides)\/[^/]+\.json$/,
    schema.knowledgeSchema,
  )
  const history = new Map<string, z.infer<typeof schema.historySchema>>()
  for (const file of names.filter((n) => n.startsWith('quizzes/history/'))) {
    read.add(file)
    const record = validate(
      schema.historySchema,
      await json(content, file),
      file,
    )
    const key = record.quiz.id + '/r' + record.quiz.revision
    if (
      file !== 'quizzes/history/' + key + '.json' ||
      JSON.stringify(record.quiz.questionIds) !==
        JSON.stringify(record.questions.map((q) => q.id))
    )
      fail(file, 'history', 'quiz ID, revision or question order mismatch')
    history.set(key, record)
  }
  const lessons = new Registry<schema.ReadingLesson>()
  const bodies = new Map<string, string>()
  for (const file of names.filter((f) => /^(?:week-\d+\/day-\d+|primers\/[a-z0-9-]+)\.md$/.test(f))) {
    read.add(file)
    const raw = (await readFile(path.join(content, file), 'utf8')).replace(
      /\r\n/g,
      '\n',
    )
    const match = /^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/.exec(raw)
    if (!match) fail(file, 'frontmatter', 'expected YAML between --- lines')
    const doc = parseDocument(match[1])
    if (doc.errors.length) fail(file, 'frontmatter', doc.errors[0].message)
    const data = file.startsWith('primers/')
      ? validate(schema.primerSchema, doc.toJS(), file)
      : validate(schema.lessonSchema, doc.toJS(), file)
    lessons.add(file, data)
    bodies.set(data.id, match[2])
  }
  for (const file of names)
    if (!read.has(file)) fail(file, 'source', 'unrecognized content path')
  return {
    root,
    course,
    weeks,
    exercises,
    quizzes,
    questions,
    samples,
    compatibility,
    projects,
    knowledge,
    lessons,
    bodies,
    history,
  }
}
export type Corpus = Awaited<ReturnType<typeof readCorpus>>

export async function samplePath(root: string, name: string, file: string) {
  if (!/^samples\/[\w./-]+$/.test(name) || name.split('/').includes('..'))
    fail(file, 'path', 'expected a relative path inside samples/')
  const base = await realpath(path.join(root, 'samples'))
  const target = await realpath(path.join(root, name)).catch(() =>
    fail(file, 'path', 'missing ' + name),
  )
  const relative = path.relative(base, target)
  if (
    relative.startsWith('..' + path.sep) ||
    relative === '..' ||
    path.isAbsolute(relative)
  )
    fail(file, 'path', 'outside samples/')
  return target
}
