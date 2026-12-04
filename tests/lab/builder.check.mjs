import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, stat, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { browser, command, start, withZip } from './web-helpers.mjs'

function ids(html) {
  return [...html.matchAll(/data-id="(\d+)"/g)].map((match) => Number(match[1]))
}

test('D49 ZIP builds Kentico registrations and renders five fixture widgets with one valid submission', async () => {
  await withZip('d49', async (root) => {
    command(root, 'dotnet', [
      'build',
      'm07/kentico/BuilderBridge.csproj',
      '--nologo',
    ])
    const project = 'm07/solution/Site'
    command(root, 'dotnet', ['build', project, '--nologo'])
    const app = await start(root, project, {}, 'BuilderSite')
    try {
      const web = browser(app.url)
      const landing = '/vi-VN/landing'
      const result = await web.request(landing)
      assert.equal(result.status, 200)
      const html = result.body
      assert.match(
        html,
        /data-template="landing"[\s\S]*data-area="corporate-main"/,
      )
      assert.match(
        html,
        /data-section="hero"[\s\S]*data-zone="lead"[\s\S]*data-widget="hero-a"/,
      )
      assert.match(html, /data-widget="hero-b"[\s\S]*<h2>Corporate Lab<\/h2>/)
      assert.doesNotMatch(
        html.match(/data-widget="hero-a"[\s\S]*?<\/article>/)?.[0] ?? '',
        /<img/,
      )
      assert.match(
        html,
        /data-widget="story-a"[\s\S]*alt="Hai vùng nội dung nằm cạnh nhau"/,
      )
      assert.match(
        html,
        /1\. Tôi bắt đầu ở đâu\?[\s\S]*2\. Tôi liên hệ thế nào\?/,
      )
      assert.match(html, /href="\/vi-VN\/landing#contact"/)
      assert.doesNotMatch(html, /Liên kết đang chuẩn bị/)
      assert.deepEqual(ids(html), [7, 1])
      assert.equal((await web.request('/vi-VN/articles/razor')).status, 200)
      assert.match(
        (await web.request(landing + '?alternate=true')).body,
        /data-section="information"[\s\S]*data-section="hero"/,
      )
      const content = (await web.request('/vi-VN/content')).body
      assert.match(content, /data-template="content"/)
      assert.doesNotMatch(content, /data-widget="hero-a"/)
      assert.equal(
        (await fetch(app.url + '/_content/BuilderWeb/media/layout.png')).status,
        200,
      )

      const form = landing + '/contact'
      const invalid = await web.submit(
        form,
        {
          'Contact.Email': 'invalid',
          'Contact.Topic': 'Other',
          'Contact.Message': 'Dữ liệu giả',
        },
        landing,
      )
      assert.equal(invalid.status, 200)
      assert.match(invalid.body, /Email chưa hợp lệ/)
      assert.match(invalid.body, /Chọn chủ đề trong danh sách/)
      assert.equal((await web.request(landing + '/receipt/1')).status, 404)
      assert.equal(
        (
          await web.request(form, {
            'Contact.Email': 'learner@example.test',
            'Contact.Topic': 'General',
            'Contact.Message': 'Nội dung giả',
          })
        ).status,
        400,
      )
      const valid = await web.submit(
        form,
        {
          'Contact.Email': 'learner@example.test',
          'Contact.Topic': 'General',
          'Contact.Message': 'Nội dung giả',
        },
        landing,
      )
      assert.equal(valid.status, 302)
      assert.equal(valid.location, landing + '/receipt/1')
      assert.match((await web.request(valid.location)).body, /Submission #1/)
      assert.match((await web.request(valid.location)).body, /Submission #1/)
      assert.equal((await web.request(landing + '/receipt/2')).status, 404)
    } finally {
      await app.stop()
    }
  })
})

test('D56 ZIP reproduces the related bug, compares source reads and smokes the published release', async () => {
  await withZip('d56', async (root) => {
    command(root, 'dotnet', ['test', 'm08/solution/Checks', '--nologo'])
    const path = resolve(root, 'm06/solution/Core/ContentFeatures.cs')
    const original = await readFile(path, 'utf8')
    const filter = 'article.Id != id && article.Category == category'
    assert.equal(original.split(filter).length, 2)
    const related = [
      'test',
      'm06/solution/Checks',
      '--filter',
      'ListingHasStablePagesRelatedAndEmptyResults',
      '--nologo',
    ]
    try {
      await writeFile(
        path,
        original.replace(filter, 'article.Category == category'),
      )
      assert.throws(
        () => command(root, 'dotnet', related),
        /Failed ListingHasStablePagesRelatedAndEmptyResults/,
      )
    } finally {
      await writeFile(path, original)
    }
    command(root, 'dotnet', related)
    const bench = command(root, 'dotnet', [
      'run',
      '--project',
      'm08/solution/Bench',
    ])
    assert.match(bench, /M07: cold=2; warm=1; ids=7,1/)
    assert.match(bench, /M08: cold=1; warm=0; ids=7,1/)

    const baseline = 'fixture-baseline'
    command(root, 'dotnet', [
      'publish',
      'm07/solution/Site',
      '-c',
      'Release',
      '-o',
      baseline,
      '--nologo',
    ])
    const release = 'fixture-release'
    command(root, 'dotnet', [
      'publish',
      'm08/solution/Site',
      '-c',
      'Release',
      '-o',
      release,
      '--nologo',
    ])
    assert.ok((await stat(resolve(root, release, 'ReleaseSite.dll'))).isFile())
    const app = await start(
      root,
      release,
      { ASPNETCORE_ENVIRONMENT: 'Production' },
      'ReleaseSite',
      '.',
    )
    try {
      const web = browser(app.url)
      const listing = await web.request('/vi-VN/landing')
      assert.equal(listing.status, 200)
      assert.deepEqual(ids(listing.body), [7, 1])
      assert.deepEqual(
        ids((await web.request('/vi-VN/landing?category=web')).body),
        [7, 1],
      )
      assert.deepEqual(
        ids((await web.request('/vi-VN/landing?category=cms')).body),
        [8],
      )
      assert.deepEqual(
        ids((await web.request('/en-US/landing?category=cms')).body),
        [],
      )
      assert.match(
        (await web.request('/en-US/articles/razor')).body,
        /Razor guide/,
      )
      assert.equal((await web.request('/vi-VN/articles/preview')).status, 404)
      assert.equal(
        (await fetch(app.url + '/_content/BuilderWeb/builder.css')).status,
        200,
      )
      assert.equal(
        (await fetch(app.url + '/_content/BuilderWeb/media/layout.png')).status,
        200,
      )
    } finally {
      await app.stop()
    }

    const restored = await start(
      root,
      baseline,
      { ASPNETCORE_ENVIRONMENT: 'Production' },
      'BuilderSite',
      '.',
    )
    try {
      const result = await browser(restored.url).request('/vi-VN/landing')
      assert.equal(result.status, 200)
      assert.deepEqual(ids(result.body), [7, 1])
      assert.doesNotMatch(result.body, /aria-label="Lọc bài trong fixture"/)
    } finally {
      await restored.stop()
    }
  })
})
