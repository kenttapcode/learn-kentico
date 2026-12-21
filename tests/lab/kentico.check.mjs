import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { command, start, withZip } from './web-helpers.mjs'

test('M05 extracts the fixture, uses the M02 service and builds the real WebApp 13.0.219 adapter', async () => {
  await withZip('d35', async (root) => {
    const trace = 'm05/solution/Trace'
    command(root, 'dotnet', ['build', trace, '--nologo'])
    const run = (name) =>
      command(root, 'dotnet', [
        'run',
        '--no-build',
        '--project',
        trace,
        '--',
        name,
      ])
    assert.match(
      run('tree'),
      /corporate \| 10 \| root \| 0[\s\S]*corporate \| 1 \| 11 \| 2/,
    )
    assert.match(
      run('model'),
      /Title \| Text\(120\) \| required[\s\S]*MediaUrl \| Text\(450\) \| optional/,
    )
    assert.match(run('map'), /Before: Razor; After: Razor mới; SEO: Razor mới/)
    assert.equal(run('retrieve').trim(), '7,1')
    assert.match(
      run('media'),
      /Public: Razor; Editor fixture: Razor · bản nháp; Media: \(fallback\)/,
    )
    command(root, 'dotnet', [
      'build',
      'm05/kentico/KenticoBridge.csproj',
      '--nologo',
    ])
  })
})

test('D32 solutions compile inside the supplied map case and preserve the correct SEO title', async () => {
  await withZip('d32', async (root) => {
    const project = 'm05/solution/Trace'
    const file = resolve(root, project, 'Program.cs')
    const starter = await readFile(file, 'utf8')
    for (const [id, expected] of [
      ['ex32-rename', ['Razor', 'Razor mới', 'Razor mới']],
      ['ex32-override', ['Routing', 'Routing và MVC']],
    ]) {
      const { solution } = JSON.parse(
        await readFile('dist/content/exercises/' + id + '.json', 'utf8'),
      )
      const program = starter.replace(
        /case "map":[\s\S]*?break;/,
        () => 'case "map":\n' + solution + '\nbreak;',
      )
      assert.notEqual(program, starter)
      await writeFile(file, program)
      const output = command(root, 'dotnet', ['run', '--project', project, '--', 'map'])
      assert.deepEqual(output.trim().split(/\r?\n/).slice(-expected.length), expected)
    }
  })
})

test('M06 tests the fixture and serves isolated language, paging, SEO, related and routing results', async () => {
  await withZip('d42', async (root) => {
    command(root, 'dotnet', ['test', 'm06/solution/Checks', '--nologo'])
    const project = 'm06/solution/Web'
    command(root, 'dotnet', ['build', project, '--nologo'])
    const app = await start(root, project, {}, 'CorporateContent')
    try {
      const get = async (path, status = 200) => {
        const response = await fetch(app.url + path, { redirect: 'manual' })
        const html = (await response.text()).replace(
          /&#x([a-f0-9]+);/gi,
          (_, code) => String.fromCodePoint(parseInt(code, 16)),
        )
        assert.equal(response.status, status, path + ': ' + html)
        return html
      }
      const ids = (html) =>
        [...html.matchAll(/data-id="(\d+)"/g)].map((match) => Number(match[1]))
      const home = await get('/vi-VN')
      assert.match(
        home,
        /aria-label="Chương mục"[\s\S]*\/vi-VN\/about[\s\S]*\/vi-VN\/articles/,
      )
      assert.doesNotMatch(home, /\/articles\/resources/)
      assert.match(
        await get('/vi-VN/articles/resources'),
        /<h1>Tài nguyên<\/h1>/,
      )

      const first = await get('/vi-VN/articles?category=web&page=1')
      assert.deepEqual(ids(first), [7, 1])
      assert.match(
        first,
        /href="[^"]*category=web[^"]*page=2|href="[^"]*page=2[^"]*category=web/,
      )
      assert.deepEqual(
        ids(await get('/vi-VN/articles?category=web&page=2')),
        [3],
      )
      assert.deepEqual(
        ids(await get('/vi-VN/articles?q=RAZOR&category=web')),
        [7, 1],
      )
      assert.match(
        await get('/vi-VN/articles?q=none-none'),
        /Không có bài phù hợp/,
      )
      assert.match(
        await get('/en-US/articles?q=none-none'),
        /No matching articles/,
      )

      const razor = await get('/vi-VN/articles/razor')
      assert.match(razor, /<title>Razor<\/title>/)
      assert.match(
        razor,
        /name="description" content="Ví dụ Razor tại Việt Nam\."/,
      )
      assert.match(
        razor,
        /aria-label="Breadcrumb"[\s\S]*href="\/vi-VN"[\s\S]*href="\/vi-VN\/articles"[\s\S]*aria-current="page">Razor/,
      )
      assert.match(razor, /Chưa có ảnh minh họa/)
      assert.deepEqual(ids(razor), [7, 3])
      assert.match(
        await get('/vi-VN/articles/routing'),
        /<title>Routing và MVC<\/title>/,
      )
      assert.match(await get('/en-US/articles/razor'), /<h1>Razor guide<\/h1>/)
      for (const url of [
        '/vi-VN/articles/preview',
        '/vi-VN/articles/preview?preview=true',
        '/fr-FR/articles/razor',
        '/vi-VN/articles/missing',
      ])
        await get(url, 404)
      await get('/vi-VN/articles?page=abc', 400)
    } finally {
      await app.stop()
    }
  })
})
