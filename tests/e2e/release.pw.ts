import { test, expect } from '@playwright/test'

test('static release serves the app, lesson, search and lab at the configured base', async ({
  page,
  request,
  baseURL,
}) => {
  const errors: string[] = []
  const external: string[] = []
  const base = new URL(baseURL!)
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('response', (response) => {
    if (response.status() >= 400)
      errors.push(response.status() + ' ' + response.url())
  })
  page.on('request', (req) => {
    if (new URL(req.url()).origin !== base.origin) external.push(req.url())
  })

  await page.goto('./#/lesson/d09?section=examples')
  await expect(page.locator('#examples')).toBeFocused()
  await page.reload()
  await expect(page.locator('#examples')).toBeFocused()
  await page.goto('./#/search?q=IPageRetriever')
  await expect(
    page.getByRole('link', { name: 'IPageRetriever', exact: true }),
  ).toBeVisible()

  for (const path of [
    'content/manifest.json',
    'content/lessons/d09.json',
    'content/search.json',
  ]) {
    const response = await request.get(new URL(path, base).href)
    expect(response.ok(), path).toBe(true)
    expect(response.headers()['content-type']).toMatch(/application\/json/)
  }
  const lab = await request.get(new URL('content/labs/kentico-labs.zip', base).href)
  expect(lab.ok()).toBe(true)
  expect((await lab.body()).subarray(0, 4).toString('hex')).toBe('504b0304')
  expect(errors).toEqual([])
  expect(external).toEqual([])
})
