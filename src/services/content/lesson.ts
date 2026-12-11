import { lessonQuizzes } from '../../types/content'
import type { z } from 'zod'
import type {
  ReadingLesson,
  Sample,
  exerciseSchema,
  quizSchema,
  questionSchema,
  compatibilitySchema,
} from '../../types/content'

export type Exercise = z.infer<typeof exerciseSchema>
export type Quiz = z.infer<typeof quizSchema>
export type Question = z.infer<typeof questionSchema>
type Compatibility = z.infer<typeof compatibilitySchema>
export type Block = {
  type: 'code'
  language: string
  code: string
  lines: { text: string; style?: Record<string, string> }[][]
}
export type DocNode =
  | Block
  | { type: 'heading'; id: string; depth: number; title: string }
  | { type: 'text' | 'inlineCode'; value: string }
  | { type: 'list'; ordered: boolean; start?: number; children: DocNode[] }
  | { type: 'link'; url: string; children: DocNode[] }
  | { type: 'callout'; kind: string; children: DocNode[] }
  | { type: 'sample'; id: string; block: Block }
  | { type: 'quiz' | 'exercise' | 'compatibility'; id: string }
  | {
      type:
        | 'paragraph'
        | 'strong'
        | 'emphasis'
        | 'blockquote'
        | 'listItem'
        | 'table'
        | 'tableRow'
        | 'tableCell'
        | 'delete'
      children: DocNode[]
    }
  | { type: 'break' | 'thematicBreak' }
export type Heading = Extract<DocNode, { type: 'heading' }>
export const asset = (suffix: string) =>
  import.meta.env.BASE_URL + 'content/' + suffix

export async function read<T>(name: string, signal: AbortSignal): Promise<T> {
  const res = await fetch(asset(name + '.json'), { signal })
  if (!res.ok) throw new Error('HTTP ' + res.status + ' · ' + name)
  return res.json()
}
export async function group<T>(name: string, ids: string[], signal: AbortSignal) {
  const entries = await Promise.all(
    ids.map(
      async (id) => [id, await read<T>(name + '/' + id, signal)] as const,
    ),
  )
  return Object.fromEntries(entries) as Record<string, T>
}
export async function readLesson(id: string, signal: AbortSignal) {
  const { lesson, nodes } = await read<{ lesson: ReadingLesson; nodes: DocNode[] }>(
    'lessons/' + id,
    signal,
  )
  const [samples, exercises, quizzes, compatibility] = await Promise.all([
    group<Sample>('samples', lesson.sampleIds, signal),
    group<Exercise>('exercises', lesson.exerciseIds, signal),
    group<Quiz>(
      'quizzes',
      lessonQuizzes(lesson),
      signal,
    ),
    group<Compatibility>('compatibility', lesson.compatibilityIds, signal),
  ])
  const questions = await group<Question>(
    'questions',
    [...new Set(Object.values(quizzes).flatMap((q) => q.questionIds))],
    signal,
  )
  return {
    lesson,
    nodes,
    samples,
    exercises,
    quizzes,
    questions,
    compatibility,
  }
}
export type LessonData = Awaited<ReturnType<typeof readLesson>>
