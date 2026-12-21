import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { unzipSync } from 'fflate'

test('Project Workspace follows all eight milestones and keeps checklist progress', async ({
  page,
}) => {
  await page.goto('./#/')
  await page
    .getByRole('navigation', { name: 'Điều hướng chính' })
    .getByRole('link', { name: 'Dự án' })
    .click()
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name: 'Tải ZIP cả khóa' }).click(),
  ])
  expect(download.suggestedFilename()).toBe('kentico-labs.zip')
  const zip = unzipSync(await readFile((await download.path())!))
  for (let milestone = 1; milestone <= 8; milestone++) {
    const id = 'm0' + milestone
    await expect(page).toHaveURL(new RegExp('#/projects/' + id + '$'))
    await expect(
      page.getByRole('heading', { name: 'Hướng dẫn triển khai' }),
    ).toBeVisible()

    const checks = page.getByRole('group', { name: 'Checklist tự kiểm' })
    const firstCheck = checks.getByRole('checkbox').first()
    await expect(firstCheck).not.toBeChecked()
    if (milestone === 1) {
      await firstCheck.check()
      await page.reload()
      await expect(firstCheck).toBeChecked()
    }

    const reference = page.locator('details', {
      hasText: 'Lời giải tham chiếu',
    })
    await expect(reference).not.toHaveAttribute('open', '')
    await reference.getByText('Lời giải tham chiếu', { exact: true }).click()
    const solution = await reference.locator('code').textContent()
    expect(solution).toBeTruthy()
    const folder = 'd' + String(milestone * 7).padStart(2, '0') + '/'
    expect(solution!.startsWith(folder)).toBe(true)
    await expect(page.getByRole('link', { name: 'Tải ZIP cả khóa' }))
      .toHaveAttribute('href', /content\/labs\/kentico-labs\.zip$/)
    expect(Object.keys(zip).some((name) => name.startsWith(solution!))).toBe(
      true,
    )

    if (milestone < 8)
      await page
        .getByRole('navigation', { name: 'Chuyển milestone' })
        .getByRole('link', { name: /Tiếp theo/ })
        .click()
  }
  await page
    .getByRole('navigation', { name: 'Tám milestone' })
    .getByRole('link', { name: /M01/ })
    .click()
  await expect(page.getByRole('checkbox').first()).toBeChecked()
})

test('Knowledge Base supports mobile navigation, direct links and return to a lesson heading', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto('./#/')
  await page.getByRole('button', { name: 'Mục lục khóa' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'Tra cứu' }).click()
  await expect(
    page.getByRole('heading', { name: 'Kho kiến thức' }),
  ).toBeFocused()
  await expect(
    page.getByRole('region', { name: 'Cheat sheet' }).getByRole('link'),
  ).toHaveCount(5)
  const entries = await page
    .locator('section .resource-list a')
    .evaluateAll((links) =>
      links.map((link) => ({
        href: link.getAttribute('href')!,
        title: link.textContent!,
      })),
    )
  for (const { href, title } of entries) {
    await page.goto('./' + href)
    await expect(
      page.getByRole('heading', { name: title, level: 1 }),
    ).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'Bài học liên quan' }),
    ).toBeVisible()
  }
  await page.goto('./#/knowledge')
  await page.getByRole('link', { name: 'Version Compatibility Guide' }).click()
  await page.reload()
  await expect(
    page.getByRole('heading', { name: 'Version Compatibility Guide' }),
  ).toBeVisible()
  const table = page.getByRole('table').first()
  await expect(table.getByRole('row')).toHaveCount(5)
  await expect(
    table.getByText('Xperience by Kentico', { exact: true }),
  ).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  )
  await page.getByRole('combobox', { name: 'Giao diện' }).selectOption('dark')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.setViewportSize({ width: 768, height: 900 })
  await expect(page.getByRole('link', { name: 'Dự án' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    768,
  )

  await page.goto('./#/search?q=IPageRetriever')
  await page.getByRole('link', { name: 'IPageRetriever', exact: true }).click()
  await page.getByRole('link', { name: 'D33 · Ví dụ truy xuất' }).click()
  await expect(page).toHaveURL(/#\/lesson\/d33\?section=examples$/)
  await expect(page.locator('#examples')).toBeFocused()
})
