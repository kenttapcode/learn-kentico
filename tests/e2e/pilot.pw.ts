import { test, expect } from '@playwright/test'

test('start day 9, copy tested code, download starter and review quiz', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('./')
  const begin = page.getByRole('link', { name: 'Bắt đầu nhập môn · buổi 1' })
  await expect(begin).toHaveAttribute('href', '#/lesson/cs01')
  await begin.click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Chạy dòng C# đầu tiên',
  )
  await page.goto('./#/lesson/d09')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'LINQ trên collection',
  )
  await page
    .getByRole('navigation', { name: 'Trong bài này', exact: true })
    .getByText('Đọc và chạy ví dụ')
    .click()
  await page.reload()
  await expect(page.locator('#examples')).toBeFocused()
  const code = page.locator('.code-frame').filter({ hasText: 'Program.cs' })
  await code.getByRole('button', { name: 'Sao chép' }).click()
  await expect(code.getByRole('status')).toHaveText('Đã sao chép')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    '.Where(article => article.Published)',
  )
  const zip = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Tải starter .NET' }).click()
  expect((await zip).suggestedFilename()).toBe('d09.zip')
  const exercise = page.locator('.exercise').first()
  await exercise.getByText('Gợi ý', { exact: true }).click()
  await expect(exercise.locator('details').nth(0)).toHaveAttribute('open', '')
  await expect(exercise.locator('details').nth(1)).not.toHaveAttribute(
    'open',
    '',
  )
  await exercise.getByText('Lời giải và giải thích', { exact: true }).click()
  await expect(exercise.locator('pre')).toContainText('OrderBy')
  await page.getByRole('button', { name: 'Kiểm tra đáp án' }).click()
  await expect(page.getByRole('alert')).toContainText('tất cả')
  const sets = page.locator('fieldset')
  const answers = [
    '3, 1',
    'Select có thể thay kiểu phần tử.',
    'OrderByDescending(a => a.Rank).ThenBy(a => a.Id)',
    '2,4',
    'Đúng',
    'Điều kiện Published trước bước sắp xếp.',
  ]
  for (const [i, answer] of answers.entries()) {
    await sets.nth(i).getByLabel(answer, { exact: true }).check()
  }
  await sets.nth(1).locator('input').nth(2).check()
  await page.getByRole('button', { name: 'Kiểm tra đáp án' }).click()
  await expect(page.getByText('Điểm 6/6')).toBeVisible()
  await page.getByRole('button', { name: 'Làm lại' }).click()
  await expect(sets.first().locator('input').first()).not.toBeChecked()
  await page.getByRole('button', { name: 'Thu gọn chương trình' }).click()
  await expect(
    page.getByRole('button', { name: 'Mở chương trình' }),
  ).toBeVisible()
  expect(errors).toEqual([])
})
test('mobile navigation, themes, complete roadmap and missing routes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto('./#/roadmap')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Lộ trình 8 tuần',
  )
  await expect(page.locator('.weeks > details')).toHaveCount(9)
  await expect(page.locator('.week-content > ol > li')).toHaveCount(60)
  await expect(page.locator('.week-content a[href^="#/lesson/"]')).toHaveCount(
    60,
  )
  await page.getByRole('link', { name: 'Ôn truy vấn và kiến trúc' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Ôn truy vấn và kiến trúc',
  )
  const milestoneZip = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Tải starter .NET' }).click()
  expect((await milestoneZip).suggestedFilename()).toBe('d14.zip')
  await page.goto('./#/roadmap')
  await page.getByRole('link', { name: 'LINQ trên collection' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'LINQ trên collection',
  )
  const toggle = page.getByRole('button', { name: 'Mục lục khóa' })
  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
  await page.getByRole('button', { name: 'Trong bài này' }).click()
  await page
    .getByRole('navigation', { name: 'Các mục của bài' })
    .getByText('Thực hành trong IDE')
    .click()
  await expect(page.locator('#exercises')).toBeFocused()
  await page.getByLabel('Giao diện', { exact: true }).selectOption('dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('#exercises')).toBeFocused()
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
  await page.getByLabel('Giao diện', { exact: true }).selectOption('light')
  await page.goto('./#/lesson/d57')
  await page.getByRole('link', { name: 'Về lộ trình', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Lộ trình 8 tuần',
  )
})

test('a learner can read the benchmark answer as a table on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto('./#/exercises?id=ex53-measure')
  await page.getByText('Lời giải và giải thích', { exact: true }).click()
  const table = page.getByRole('table')
  await expect(table.getByRole('columnheader')).toHaveCount(4)
  await expect(table.getByRole('row').nth(2).getByRole('cell')).toHaveText(['M08', '1', '0', '7, 1'])
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})
