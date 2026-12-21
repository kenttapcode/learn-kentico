import { z } from 'zod'

const text = z.string().trim().min(1)
export const id = z.string().regex(/^[a-z][a-z0-9-]*$/)
const strings = z.array(text).min(1)
const unique = (values: string[]) => new Set(values).size === values.length
const ids = z.array(id).refine(unique, 'duplicate ID')
const track = z.enum(['k12-mvc5', 'kx13-mvc5', 'kx13-core', 'xbyk'])
const level = z.enum(['basic', 'intermediate', 'advanced'])
const status = z.enum(['not-started', 'in-progress', 'completed'])
const labFile = z.string().regex(/^(?:[\w-]+\/)*[\w-]+(?:\.[\w-]+)*\.(?:md|cs|csproj|slnx|json|sql|cshtml|css|png)$/)
const labFolder = z.string().regex(/^[\w-]+(?:\/[\w-]+)*$/)
export const courseLabPath = 'labs/kentico-labs.zip'
const positive = z.number().int().positive()
const natural = z.number().int().nonnegative()
const source = z.strictObject({
  title: text,
  url: z.url({ protocol: /^https?$/ }),
  checkedOn: z.iso.date(),
})
const evidence = z.strictObject({
  kind: z.enum(['docs', 'build', 'instance']),
  status: z.enum(['pass', 'fail', 'not-run']),
  date: z.iso.date().optional(),
  target: text.optional(),
  detail: text,
})

export const courseSchema = z.strictObject({
  id,
  contentVersion: text,
  language: z.literal('vi'),
  title: text,
  defaultTrack: track,
  outcomes: strings,
  weekIds: ids,
  primerIds: ids.optional(),
})
export const weekSchema = z.strictObject({
  id,
  number: positive,
  title: text,
  outcomes: strings,
  dayIds: ids,
  assessmentId: id,
  milestoneId: id,
  plannedTitles: z.record(id, text).optional(),
})
export const lessonSchema = z.strictObject({
  id,
  weekId: id,
  day: positive,
  kind: z.enum(['lesson', 'review', 'final']),
  title: text,
  minutes: positive,
  level,
  prereqIds: ids,
  outcomes: strings,
  tags: strings,
  sampleIds: ids,
  exerciseIds: ids,
  quizId: id,
  compatibilityIds: ids,
  sources: z.array(source).min(1),
  extraQuizIds: ids.optional(),
  lab: z
    .strictObject({
      directory: z.string().regex(/^samples(?:\/[\w-]+)*$/),
      files: z.array(labFile).min(1).refine(unique),
      practice: z.strictObject({
        from: labFolder,
        to: labFolder,
        replacements: z.record(labFile, labFile.nullable()),
      }).optional(),
    })
    .optional(),
})
export const primerSchema = lessonSchema.omit({ quizId: true, extraQuizIds: true }).extend({
  kind: z.literal('primer'),
  weekId: z.literal('intro'),
})
export type ReadingLesson = Lesson | z.infer<typeof primerSchema>
export function lessonQuizzes(lesson: ReadingLesson): string[] {
  return lesson.kind === 'primer' ? [] : [lesson.quizId, ...(lesson.extraQuizIds ?? [])]
}
export const exerciseSchema = z.strictObject({
  id,
  lessonId: id,
  title: text,
  level,
  optional: z.boolean(),
  prompt: text,
  input: text.optional(),
  expected: text.optional(),
  starterSampleId: id.optional(),
  review: z.strictObject({ lessonId: id, sectionId: id, topic: text }).optional(),
  solutionTable: z.strictObject({ columns: strings, rows: z.array(strings).min(1) })
    .refine((t) => t.rows.every((row) => row.length === t.columns.length), 'unexpected table width').optional(),
  acceptance: strings,
  hint: text,
  solution: text,
  explanation: text,
  commonMistakes: strings,
})
export const quizSchema = z.strictObject({
  id,
  ownerDayId: id,
  scope: z.enum(['lesson', 'week', 'final']),
  title: text,
  revision: positive,
  questionIds: ids.refine((a) => a.length > 0, 'empty quiz'),
})
export const questionSchema = z
  .strictObject({
    id,
    kind: z.enum(['single', 'multi', 'boolean', 'output', 'bug', 'best']),
    prompt: text,
    code: text.optional(),
    choices: z.array(z.strictObject({ id, text, why: text })).min(2),
    correctIds: ids,
    explanation: text,
  })
  .superRefine((q, ctx) => {
    const choices = q.choices.map((c) => c.id)
    if (!unique(choices) || (q.kind === 'boolean' && choices.length !== 2))
      ctx.addIssue({
        code: 'custom',
        path: ['choices'],
        message: 'duplicate choices or invalid boolean choices',
      })
    if (
      !q.correctIds.length ||
      q.correctIds.some((c) => !choices.includes(c)) ||
      (q.kind !== 'multi' && q.correctIds.length !== 1)
    )
      ctx.addIssue({
        code: 'custom',
        path: ['correctIds'],
        message: 'expected correct choice IDs for this question kind',
      })
  })
export const milestoneSchema = z.strictObject({
  id,
  weekId: id,
  previousId: id.optional(),
  title: text,
  requirements: strings,
  stories: strings,
  tasks: strings,
  starter: text,
  guide: strings,
  checklist: z
    .array(
      z.strictObject({
        id,
        criterion: text,
        lessonId: id.optional(),
        source: text.optional(),
      }),
    )
    .min(1),
  referenceSolution: text,
  evidence: strings,
})
export const compatibilitySchema = z.strictObject({
  id,
  topic: text,
  variants: z
    .array(
      z.strictObject({
        track,
        runtime: text,
        package: text.optional(),
        versionRange: text.optional(),
        support: z.enum([
          'supported',
          'deprecated',
          'unavailable',
          'unverified',
        ]),
        implementation: text,
        replacement: text.optional(),
        sources: z.array(source).min(1),
        checks: z.array(evidence).min(1),
      }),
    )
    .length(4)
    .refine((a) => unique(a.map((v) => v.track)), 'expected all four tracks'),
})
export const sampleSchema = z
  .strictObject({
    id,
    path: text,
    region: id.optional(),
    language: text,
    runtime: text,
    dependencies: z.array(z.strictObject({ name: text, version: text })),
    command: text,
    expected: text,
    checks: z.array(evidence).min(1),
    sources: z.array(source),
    track: track.optional(),
    version: text.optional(),
  })
  .superRefine((s, ctx) => {
    if (
      (s.track || s.dependencies.some((d) => /kentico/i.test(d.name))) &&
      !(s.track && s.version && s.sources.length)
    )
      ctx.addIssue({
        code: 'custom',
        path: ['version'],
        message: 'CMS sample requires track, version and sources',
      })
  })
export const knowledgeSchema = z.strictObject({
  id,
  title: text,
  body: text,
  sourceUrl: z.url({ protocol: /^https$/ }).optional(),
  checkedOn: z.iso.date().optional(),
  points: strings.optional(),
  lessonLinks: z
    .array(
      z.strictObject({
        lessonId: id,
        sectionId: id,
        label: text,
      }),
    )
    .min(1)
    .optional(),
  sampleId: id.optional(),
  compatibilityIds: ids.optional(),
})
export const historySchema = z.strictObject({
  quiz: quizSchema,
  questions: z.array(questionSchema).min(1),
})
export const progressSchema = z.strictObject({
  schemaVersion: z.literal(1),
  courseId: id,
  contentVersion: text,
  current: z
    .strictObject({ lessonId: id, sectionId: id.optional(), offsetPx: natural })
    .optional(),
  lessons: z.record(id, status),
  exercises: z.record(
    id,
    z.strictObject({ status, note: z.string(), code: z.string() }),
  ),
  attempts: z.array(
    z.strictObject({
      id,
      quizId: id,
      revision: positive,
      submittedAt: z.iso.datetime({ offset: true }),
      answers: z.array(
        z.strictObject({
          questionId: id,
          selectedIds: ids,
          correct: z.boolean(),
        }),
      ),
      earned: natural,
      total: positive,
    }),
  ),
  bookmarks: ids,
  notes: z.record(id, z.string()),
  activeSeconds: z.record(id, natural),
  milestoneChecks: z.record(id, ids),
  preferences: z.strictObject({
    theme: z.enum(['system', 'light', 'dark']),
    sidebarCollapsed: z.boolean(),
  }),
})
export type Lesson = z.infer<typeof lessonSchema>
export type Sample = z.infer<typeof sampleSchema>
export type Milestone = z.infer<typeof milestoneSchema>
export type Knowledge = z.infer<typeof knowledgeSchema>
export type Compatibility = z.infer<typeof compatibilitySchema>
export type KnowledgeKind =
  | 'glossary'
  | 'cheat-sheet'
  | 'common-error'
  | 'version-guide'
export type KnowledgeSummary = Pick<Knowledge, 'id' | 'title'> & {
  kind: KnowledgeKind
}
export type ProjectSummary = Pick<Milestone, 'id' | 'title'> & {
  assessmentId: string
  labDirectory?: string
}
export type Course = z.infer<typeof courseSchema>
export type Week = z.infer<typeof weekSchema>
export type UserProgress = z.infer<typeof progressSchema>
type DayIdentity = Pick<Lesson, 'id' | 'day' | 'weekId' | 'title'>
export type DaySummary = DayIdentity &
  (
    | { payload: null }
    | ({ payload: string } & Pick<
        ReadingLesson,
        'kind' | 'minutes' | 'level' | 'prereqIds' | 'outcomes' | 'tags'
      >)
  )
export interface Manifest {
  course: Course
  weeks: Week[]
  primers: DaySummary[]
  days: DaySummary[]
}
