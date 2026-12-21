import { test, expect, type Page } from '@playwright/test'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { unzipSync } from 'fflate'
import type { UserProgress } from '../../src/types/content'

test.use({ actionTimeout: 10000 })
const key = 'kentico-learning:corporate-mvc'
async function snapshot(page: Page): Promise<UserProgress | null> {
  return page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? 'null'),
    key,
  )
}
const code =
  'articles.Where(a => a.Published).Select(a => a.Id).OrderBy(id => id).ToArray()'
const note = 'Lọc draft trước khi sắp.\nThenBy xử lý cùng rank.'
async function takeQuiz(page: Page, perfect: boolean) {
  const questions = page.locator('fieldset')
  const answers = [
    '3, 1',
    'Select có thể thay kiểu phần tử.',
    'OrderByDescending(a => a.Rank).ThenBy(a => a.Id)',
    '2,4',
    'Đúng',
    'Điều kiện Published trước bước sắp xếp.',
  ]
  for (const [i, label] of answers.entries())
    await questions.nth(i).getByLabel(label, { exact: true }).check()
  if (perfect) await questions.nth(1).locator('input').nth(2).check()
  await page.getByRole('button', { name: 'Kiểm tra đáp án' }).click()
  await expect(page.getByText(perfect ? 'Điểm 6/6' : 'Điểm 5/6')).toBeVisible()
}
test('D09: run learner code, complete, retry, resume, export and restore on a fresh device', async ({
  page,
  browser,
}, testInfo) => {
  test.setTimeout(120000)
  await page.goto('./#/roadmap')
  await page.getByRole('link', { name: 'LINQ trên collection' }).click()
  const down = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Tải ZIP cả khóa' }).click()
  const root = testInfo.outputPath('lab')
  const lab = path.join(root, 'd09')
  const files = unzipSync(await readFile((await (await down).path())!), {
    filter: ({ name }) => name.startsWith('d09/'),
  })
  for (const [file, bytes] of Object.entries(files)) {
    const dest = path.resolve(root, file)
    expect(dest.startsWith(path.resolve(lab) + path.sep)).toBe(true)
    await mkdir(path.dirname(dest), { recursive: true })
    await writeFile(dest, bytes)
  }
  const listing = path.join(lab, 'starter/Listing.cs')
  const starter = await readFile(listing, 'utf8')
  await writeFile(
    listing,
    starter
      .replace('=> [];', '=> ' + code + ';')
      .replace(
        '=> [];',
        '=> articles.Where(a => a.Published).OrderByDescending(a => a.Rank).ThenBy(a => a.Id).Select(a => new ArticleCard(a.Id, a.Title)).ToArray();',
      ),
  )
  const run = (cmd: string) =>
    execFileSync('dotnet', ['run', '--project', 'starter', '--', cmd], {
      cwd: lab,
      encoding: 'utf8',
      timeout: 45000,
    }).trim()
  run('check-ids')
  run('check-cards')
  expect(run('listing').replaceAll('\r', '')).toBe(
    '1, 3\n1 | Razor\n3 | Routing',
  )
  await page.getByLabel('Giao diện', { exact: true }).selectOption('dark')
  await page.getByLabel('Ghi chú cá nhân').fill(note)
  await page
    .getByRole('button', { name: 'Đánh dấu hoàn thành', exact: true })
    .click()
  await page
    .getByRole('button', { name: 'Đánh dấu ôn tập', exact: true })
    .click()
  const ex = page.locator('.exercise').first()
  await ex.getByLabel('Trạng thái bài tập').selectOption('completed')
  await ex.getByText('Code và ghi chú của tôi').click()
  await ex.getByLabel('Code tự viết').fill(code)
  await ex.getByLabel('Ghi chú bài tập').fill('Seed đạt')
  await takeQuiz(page, false)
  await page.getByRole('link', { name: 'Quiz', exact: true }).click()
  await page.getByRole('button', { name: /5\/6/ }).click()
  await page.getByLabel('Chỉ xem câu sai').check()
  await expect(page.locator('.history-question')).toHaveCount(1)
  await page.getByRole('link', { name: 'Làm lại đề hiện hành' }).click()
  await takeQuiz(page, true)
  await page.getByRole('link', { name: 'Bài tập', exact: true }).click()
  for (const [label, v] of [
    ['Tuần', 'w02'],
    ['Chủ đề', 'LINQ'],
    ['Độ khó', 'basic'],
    ['Trạng thái', 'completed'],
  ])
    await page
      .getByRole('combobox', { name: label, exact: true })
      .selectOption(v)
  await expect(page.locator('.resource-list li')).toHaveCount(1)
  await page.getByRole('link', { name: 'Lọc ID cho danh sách public' }).click()
  await page.getByText('Code và ghi chú của tôi').click()
  await expect(page.getByLabel('Code tự viết')).toHaveValue(code)
  await page.goto('./#/lesson/d09')
  await expect(page.getByLabel('Ghi chú cá nhân')).toHaveValue(note)
  const anchorY = await page.locator('#examples').evaluate((el) => {
    el.scrollIntoView()
    const start = window.scrollY
    window.scrollBy(0, 21)
    return start
  })
  await expect
    .poll(async () => (await snapshot(page))?.current)
    .toEqual({ lessonId: 'd09', sectionId: 'examples', offsetPx: 21 })
  await page.reload()
  await expect(page.locator('#examples')).toBeFocused()
  const position = () => page.evaluate(() => window.scrollY).then((y) => y - anchorY)
  expect(await position()).toBe(21)
  await expect.poll(async () => (await snapshot(page))?.current?.offsetPx).toBe(21)
  await page.getByRole('link', { name: /Kentico\s*Lab/ }).click()
  await expect(page.getByText('1 / 48')).toBeVisible()
  await expect(page.getByText('100%', { exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Học tiếp ngày 9' }).click()
  await expect(page.locator('#examples')).toBeFocused()
  expect(await position()).toBe(21)
  await page.goto('./#/backup')
  const exportEvent = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Xuất tiến độ JSON' }).click()
  const buffer = await readFile((await (await exportEvent).path())!)
  const original = JSON.parse(buffer.toString()) as UserProgress
  expect(original.attempts.map((a) => a.earned)).toEqual([5, 6])
  const second = await browser.newContext()
  try {
    const restored = await second.newPage()
    await restored.goto(page.url())
    const upload = (bytes: Buffer) =>
      restored.getByLabel('Chọn backup JSON').setInputFiles({
        name: 'backup.json',
        mimeType: 'application/json',
        buffer: bytes,
      })
    await upload(Buffer.from('{'))
    await expect(restored.getByRole('alert')).toContainText('JSON')
    const tampered = structuredClone(original)
    tampered.attempts[0].answers[0].selectedIds = ['obsolete-option']
    await upload(Buffer.from(JSON.stringify(tampered)))
    await expect(restored.getByRole('alert')).toContainText('khớp với bản đề')
    expect(await snapshot(restored)).toBeNull()
    await upload(buffer)
    await restored.getByRole('button', { name: 'Hủy', exact: true }).click()
    expect(await snapshot(restored)).toBeNull()
    await upload(buffer)
    await restored.getByRole('button', { name: 'Xác nhận thay thế' }).click()
    await expect(restored.getByText('Đã khôi phục tiến độ.')).toBeVisible()
    expect(await snapshot(restored)).toEqual(original)
    await restored.reload()
    await expect(restored.locator('html')).toHaveAttribute('data-theme', 'dark')
    const base = restored.url().split('#')[0]
    await restored.route('**/quizzes/quiz09.json', async (route) => {
      const response = await route.fetch()
      await route.fulfill({ json: { ...(await response.json()), revision: 2 } })
    })
    const newPrompt = 'Đề phiên bản 2 dùng một seed khác.'
    await restored.route('**/questions/q09-filter.json', async (route) => {
      const response = await route.fetch()
      await route.fulfill({
        json: {
          ...(await response.json()),
          prompt: newPrompt,
          correctIds: ['opt-1'],
        },
      })
    })
    await restored.goto(base + '#/quizzes?id=quiz09')
    await expect(restored.locator('fieldset').first()).toContainText(newPrompt)
    await restored.goto(base + '#/quizzes?attempt=' + original.attempts[0].id)
    await expect(restored.locator('.history-question')).toHaveCount(6)
    await expect(restored.locator('.history-question').first()).toContainText(
      'Với seed gồm ID 3 public',
    )
    await expect(restored.locator('.history-question').first()).toContainText(
      'Đúng · 3, 1',
    )
    await restored.route('**/quizzes/history/**', (r) =>
      r.fulfill({ status: 404, body: '' }),
    )
    await restored.reload()
    await expect(restored.getByText(/Chưa có phiên bản đề này/)).toBeVisible()
    expect((await snapshot(restored))?.attempts).toEqual(original.attempts)
  } finally {
    await second.close()
  }
})
test('quota failure preserves export and refuses replacement', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('Quota', 'QuotaExceededError')
    }
  })
  await page.goto('./#/lesson/d09')
  await page.getByLabel('Ghi chú cá nhân').fill(note)
  await page.getByRole('link', { name: 'xuất backup của phiên này' }).click()
  const pending = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Xuất tiến độ JSON' }).click()
  const bytes = await readFile((await (await pending).path())!)
  expect(JSON.parse(bytes.toString()).notes.d09).toBe(note)
  await page.getByLabel('Chọn backup JSON').setInputFiles({
    name: 'restore.json',
    mimeType: 'application/json',
    buffer: bytes,
  })
  await page.getByRole('button', { name: 'Xác nhận thay thế' }).click()
  await expect(page.getByText(/Không thể ghi backup/)).toBeVisible()
  expect(await snapshot(page)).toBeNull()
})
test('global search opens the matching lesson section and glossary entry', async ({
  page,
}) => {
  await page.goto('./')
  await page.getByRole('heading', { level: 1 }).waitFor()
  await page.keyboard.press('/')
  const input = page.getByRole('searchbox')
  await input.fill('phan trang')
  await page.locator('a[href*="d09?section=summary"]').click()
  await expect(page.locator('#summary')).toBeFocused()
  await page.getByRole('link', { name: 'Tìm kiếm', exact: true }).click()
  await input.fill('ipageretriever')
  await page.getByRole('link', { name: 'IPageRetriever', exact: true }).click()
  await expect(
    page.getByRole('heading', { name: 'IPageRetriever' }),
  ).toBeVisible()
})

test('a pre-primer backup resumes the saved day and tracks primer completion separately', async ({ page }) => {
  const backup = {
    schemaVersion: 1, courseId: 'corporate-mvc', contentVersion: '0.6.0',
    current: { lessonId: 'd02', sectionId: 'examples', offsetPx: 0 },
    lessons: { d01: 'completed', d02: 'in-progress' }, exercises: {},
    attempts: [], bookmarks: ['d01'], notes: { d02: 'Ôn nullable' },
    activeSeconds: {}, milestoneChecks: {},
    preferences: { theme: 'system', sidebarCollapsed: false },
  }
  await page.goto('./#/backup')
  await page.getByLabel('Chọn backup JSON').setInputFiles({
    name: 'cu.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(backup)),
  })
  await page.getByRole('button', { name: 'Xác nhận thay thế' }).click()
  await expect(page.getByText('Đã khôi phục tiến độ.')).toBeVisible()
  await page.goto('./')
  await page.getByRole('link', { name: 'Học tiếp ngày 2' }).click()
  await expect(page.getByLabel('Ghi chú cá nhân')).toHaveValue('Ôn nullable')
  await page.goto('./#/lesson/cs01')
  await page.getByRole('button', { name: 'Đánh dấu hoàn thành' }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: 'Mở lại bài đã hoàn thành' })).toBeVisible()
  await page.goto('./')
  await expect(page.getByText('Nhập môn C# · 1/4 buổi')).toBeVisible()
  await expect(page.getByText('Đã hoàn thành 1/56 ngày')).toBeVisible()
  await page.goto('./#/backup')
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Xuất tiến độ JSON' }).click()
  const exported = JSON.parse(await readFile((await (await download).path())!, 'utf8'))
  expect(exported.lessons).toEqual({ ...backup.lessons, cs01: 'completed' })
  expect(exported.notes).toEqual(backup.notes)
  expect(exported.bookmarks).toEqual(backup.bookmarks)
})
