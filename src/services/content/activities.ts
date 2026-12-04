import { read, asset, type Exercise, type Quiz, type Question } from './lesson'
export interface Activities {
  exercises: Pick<Exercise, 'id' | 'title' | 'lessonId' | 'level'>[]
  quizzes: Pick<Quiz, 'id' | 'ownerDayId' | 'scope' | 'title'>[]
  knowledgeIds: string[]
}
export const loadActivities = (signal: AbortSignal) =>
  read<Activities>('activities', signal)
export interface Archive {
  quiz: Quiz
  questions: Question[]
}
export async function readArchive(
  id: string,
  revision: number,
  signal: AbortSignal,
) {
  const response = await fetch(
    asset('quizzes/history/' + id + '/r' + revision + '.json'),
    { signal },
  )
  if (response.status === 404) return null
  if (!response.ok) throw Error('HTTP ' + response.status)
  // Some static hosts return the SPA entry page for a missing revision.
  if (response.headers.get('content-type')?.includes('text/html')) return null
  const archive = (await response.json()) as Archive
  if (archive.quiz.id !== id || archive.quiz.revision !== revision)
    throw Error('Bản đề trả về khác phiên bản đã yêu cầu.')
  return archive
}
