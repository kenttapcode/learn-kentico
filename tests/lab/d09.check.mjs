import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { withZip } from './web-helpers.mjs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

test('starter đã đóng gói và hai lời giải trong giáo trình chạy được từ thư mục sạch', async () => {
  await withZip('d09', async (root, files) => {
    assert.deepEqual(files.sort(), [
      'README.md',
      'global.json',
      'shared/Article.cs',
      'shared/Checks.cs',
      'shared/Program.cs',
      'starter/ArticleLab.csproj',
      'starter/Listing.cs',
    ])
    function run(args, code = 0) {
      const result = spawnSync(
        'dotnet',
        ['run', '--project', 'starter', ...args],
        { cwd: root, encoding: 'utf8' },
      )
      assert.equal(
        result.status,
        code,
        result.error?.message ?? result.stdout + result.stderr,
      )
      return result.stdout.trim().replaceAll('\r\n', '\n')
    }
    assert.equal(run([]), 'Routing, Razor')
    assert.match(run(['--', 'check-ids'], 1), /FAIL/)
    assert.match(run(['--', 'check-cards'], 1), /FAIL/)

    const target = path.join(root, 'starter/Listing.cs')
    let learner = await readFile(target, 'utf8')
    for (const id of ['ex09-ids', 'ex09-cards']) {
      const exercise = JSON.parse(
        await readFile('content/exercises/' + id + '.json', 'utf8'),
      )
      learner = learner.replace('=> [];', '{\n' + exercise.solution + '\n}')
    }
    await writeFile(target, learner)
    assert.doesNotMatch(run(['--', 'check-ids']), /FAIL/)
    assert.doesNotMatch(run(['--', 'check-cards']), /FAIL/)
    assert.equal(run(['--', 'listing']), '1, 3\n1 | Razor\n3 | Routing')
  })
})
