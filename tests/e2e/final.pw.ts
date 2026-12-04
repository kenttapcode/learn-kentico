import { test, expect } from '@playwright/test'

test('D55 records lesson and week quiz separately and D56 has its own assessment', async ({
  page,
}) => {
  await page.goto('./#/lesson/d55')
  const quizzes = page.locator('.quiz-panel')
  await expect(quizzes).toHaveCount(2)
  for (const panel of await quizzes.all()) {
    await expect(panel.locator('fieldset')).toHaveCount(5)
    for (const question of await panel.locator('fieldset').all()) {
      await question.getByRole('radio').first().check()
    }
    await panel.getByRole('button', { name: 'Kiểm tra đáp án' }).click()
    await expect(panel.getByRole('status')).toContainText('Điểm')
  }
  const attempts = await page.evaluate(() => {
    const text = localStorage.getItem('kentico-learning:corporate-mvc')
    return JSON.parse(text ?? '{}').attempts.map(
      (attempt: { quizId: string }) => attempt.quizId,
    )
  })
  expect(attempts).toEqual(['quiz55', 'quiz-week08'])

  await page.goto('./#/lesson/d56')
  await expect(
    page.getByRole('heading', { name: 'Final assessment', exact: true }),
  ).toBeVisible()
  await expect(quizzes).toHaveCount(1)
  await expect(quizzes.locator('fieldset')).toHaveCount(5)
})
