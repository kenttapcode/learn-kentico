import AxeBuilder from '@axe-core/playwright'
import { test, expect } from '@playwright/test'

const pages = [
  ['./#/', 'Học Kentico MVC'],
  ['./#/roadmap', 'Lộ trình 8 tuần'],
  ['./#/lesson/d02', 'Kiểu dữ liệu, nullable và chuyển kiểu'],
  ['./#/lesson/d09?section=examples', 'LINQ trên collection'],
  ['./#/exercises', 'Trung tâm bài tập'],
  ['./#/quizzes', 'Trung tâm quiz'],
  ['./#/projects/m01', 'Console Article Manager'],
  ['./#/knowledge?id=kentico-versions', 'Version Compatibility Guide'],
  ['./#/search?q=IPageRetriever', 'Tìm trong khóa học'],
  ['./#/backup', 'Sao lưu tiến độ'],
]

for (const scenario of [
  { theme: 'light', width: 1440, height: 900 },
  { theme: 'dark', width: 320, height: 740 },
]) {
  test(
    'WCAG checks for all main screens in ' + scenario.theme,
    async ({ page }) => {
      test.setTimeout(90000)
      const { theme, width, height } = scenario
      await page.setViewportSize({ width, height })
      await page.goto('./')
      await page
        .getByRole('combobox', { name: 'Giao diện' })
        .selectOption(theme)
      for (const [url, heading] of pages) {
        await test.step(url, async () => {
          await page.goto(url)
          await expect(page.getByRole('heading', { level: 1 })).toContainText(
            heading,
          )
          const result = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze()
          expect
            .soft(
              result.violations.map(({ id, nodes }) => ({
                id,
                targets: nodes.map((node) => node.target),
              })),
              url,
            )
            .toEqual([])
          expect
            .soft(
              await page.evaluate(() => document.documentElement.scrollWidth),
              url,
            )
            .toBeLessThanOrEqual(width)
        })
      }
    },
  )
}

test('keyboard reaches the lesson, quiz feedback and backup at a narrow reading width', async ({
  page,
}) => {
  await page.setViewportSize({ width: 640, height: 450 })
  await page.goto('./#/lesson/d09')
  await expect(page.locator('h1')).toHaveText('LINQ trên collection')

  const skip = page.getByRole('link', { name: 'Đến nội dung chính' })
  await skip.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()

  const drawer = page.getByRole('button', { name: 'Mục lục khóa' })
  await drawer.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Chương trình học' })
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Tab')
  expect(
    await dialog.evaluate((element) =>
      element.contains(document.activeElement),
    ),
  ).toBe(true)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(drawer).toBeFocused()

  const toc = page.getByRole('button', { name: 'Trong bài này' })
  const examples = page
    .getByRole('navigation', { name: 'Các mục của bài' })
    .getByRole('link', { name: 'Đọc và chạy ví dụ' })
  for (let attempt = 0; attempt < 2; attempt++) {
    await toc.press('Enter')
    await examples.press('Enter')
    await expect(page.locator('#examples')).toBeFocused()
  }

  const hint = page.getByText('Gợi ý', { exact: true }).first()
  await hint.press('Space')
  await expect(hint.locator('..')).toHaveAttribute('open', '')

  const submit = page.getByRole('button', { name: 'Kiểm tra đáp án' })
  await submit.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('alert')).toContainText('tất cả')
  await expect(page.getByRole('radio').first()).toBeFocused()

  await page.goto('./#/backup')
  const exportButton = page.getByRole('button', { name: /Xuất/ })
  await exportButton.focus()
  const download = page.waitForEvent('download')
  await page.keyboard.press('Enter')
  expect((await download).suggestedFilename()).toMatch(/\.json$/)
})

test('code remains selectable when the browser denies clipboard access', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator.clipboard, 'writeText', {
      value: () =>
        Promise.reject(new DOMException('Clipboard denied', 'NotAllowedError')),
    })
  })
  await page.goto('./#/lesson/d09?section=examples')
  const code = page.locator('.code-frame').filter({ hasText: 'Program.cs' })
  await code.getByRole('button', { name: 'Sao chép' }).click()
  await expect(code.getByRole('status')).toContainText('Đã chọn code')
  expect(await page.evaluate(() => getSelection()?.toString())).toContain(
    '.Where(',
  )
})
