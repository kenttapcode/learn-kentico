import type { Question, Quiz } from '../../services/content/lesson'
import type { Attempt } from '../../services/progress/store'
export function matches(selected: string[], correct: string[]) {
  return (
    selected.length === correct.length &&
    new Set(selected).size === selected.length &&
    correct.every((id) => selected.includes(id))
  )
}
export function grade(
  quiz: Quiz,
  questions: Record<string, Question>,
  selected: Record<string, string[]>,
): Attempt {
  const answers = quiz.questionIds.map((questionId) => {
    const selectedIds = selected[questionId] ?? []
    return {
      questionId,
      selectedIds: [...selectedIds],
      correct: matches(selectedIds, questions[questionId].correctIds),
    }
  })
  return {
    id:
      'attempt-' +
      Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) =>
        n.toString(16).padStart(2, '0'),
      ).join(''),
    quizId: quiz.id,
    revision: quiz.revision,
    submittedAt: new Date().toISOString(),
    answers,
    earned: answers.filter((a) => a.correct).length,
    total: answers.length,
  }
}
export function latestAttempts(attempts: Attempt[]) {
  const latest = new Map<string, Attempt>()
  for (const a of attempts) {
    const prev = latest.get(a.quizId)
    if (!prev || Date.parse(prev.submittedAt) <= Date.parse(a.submittedAt))
      latest.set(a.quizId, a)
  }
  return [...latest.values()]
}
