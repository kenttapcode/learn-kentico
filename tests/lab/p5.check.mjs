import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { resolve, dirname, sep, basename } from 'node:path'
import { spawnSync } from 'node:child_process'
import { unzipSync } from 'fflate'

const json = async (file) =>
  JSON.parse(await readFile('dist/content/' + file + '.json', 'utf8'))

async function withLab(day, check) {
  const root = await mkdtemp(resolve(tmpdir(), 'kentico-p5-'))
  try {
    const zip = unzipSync(await readFile('dist/content/labs/' + day + '.zip'))
    for (const [name, content] of Object.entries(zip)) {
      const target = resolve(root, name)
      assert.ok(target.startsWith(root + sep))
      await mkdir(dirname(target), { recursive: true })
      await writeFile(target, content)
    }
    return await check(root)
  } finally {
    assert.equal(dirname(resolve(root)), resolve(tmpdir()))
    assert.ok(basename(root).startsWith('kentico-p5-'))
    await rm(root, { recursive: true, force: true })
  }
}

function dotnet(root, args, { input, status = 0 } = {}) {
  const result = spawnSync('dotnet', args, {
    cwd: root,
    encoding: 'utf8',
    input,
    timeout: 60000,
    env: { ...process.env, DOTNET_CLI_UI_LANGUAGE: 'en-US' },
  })
  assert.ifError(result.error)
  const output = result.stdout.replaceAll('\r\n', '\n').trim()
  if (status === 'nonzero')
    assert.notEqual(result.status, 0, output + result.stderr)
  else assert.equal(result.status, status, output + result.stderr)
  return { output, errors: result.stderr }
}

for (const n of [1, 2, 3, 4, 5, 6, 8, 10, 11, 12, 13]) {
  const day = 'd' + String(n).padStart(2, '0')
  test(
    day +
      ' ZIP builds, prints the documented output and checks both learner edits',
    async () => {
      const { lesson } = await json('lessons/' + day)
      const sample = await json('samples/' + lesson.sampleIds[0])
      await withLab(day, async (root) => {
        const project = n === 13 ? 'Corporate.slnx' : 'Lab.csproj'
        dotnet(root, ['build', project, '--nologo'])
        if (n === 1) {
          assert.match(dotnet(root, ['--version']).output, /^10\.0\.4\d\d$/)
          assert.match(
            dotnet(root, ['--list-runtimes']).output,
            /Microsoft\.NETCore\.App 10\./,
          )
        }
        const run = (...flags) => [
          'run',
          '--no-build',
          '--project',
          'Lab.csproj',
          ...flags,
        ]
        assert.equal(dotnet(root, run()).output, sample.expected)
        const target = resolve(root, 'Practice.cs')
        let source = (await readFile(target, 'utf8')).replaceAll('\r\n', '\n')
        for (const id of lesson.exerciseIds) {
          const exercise = await json('exercises/' + id)
          const command = id.split('-').at(-1)
          const marker = new RegExp(
            '// ' + command + '\\n[\\s\\S]*?\\n// end ' + command,
          )
          assert.match(source, marker)
          const fail = dotnet(root, run('--', command), { status: 'nonzero' })
          assert.match(fail.errors, /InvalidOperationException/)
          source = source.replace(marker, () => exercise.solution)
          await writeFile(target, source)
          dotnet(root, ['build', project, '--nologo'])
          assert.equal(dotnet(root, run('--', command)).output, 'PASS')
        }
      })
    },
  )
}

test('D07 milestone preserves data and keeps accepting commands after bad input', async () => {
  await withLab('d07', async (root) => {
    const input = [
      'oops',
      'add abc News',
      'add 4 News',
      'add 4 Again',
      'edit 4',
      'find 4',
      'edit 4 Tin đã sửa',
      'find 99',
      'add 5 Home',
      'list',
      'quit',
      '',
    ].join('\n')
    assert.equal(
      dotnet(root, ['run', '--project', 'starter'], { input }).output.split(
        '\n',
      )[1],
      'COMMAND',
    )
    const expected = [
      'Article Manager',
      'COMMAND',
      'ID',
      'ADDED',
      'DUPLICATE',
      'TITLE',
      '4 | News',
      'UPDATED',
      'MISSING',
      'ADDED',
      '1 | Razor',
      '2 | Preview',
      '3 | Routing',
      '4 | Tin đã sửa',
      '5 | Home',
    ].join('\n')
    const reference = await readFile(
      resolve(root, 'solution/EditorCommands.cs'),
      'utf8',
    )
    await writeFile(resolve(root, 'starter/EditorCommands.cs'), reference)
    assert.equal(
      dotnet(root, ['run', '--project', 'starter'], { input }).output,
      expected,
    )
    assert.equal(
      dotnet(root, ['run', '--project', 'solution'], { input }).output,
      expected,
    )
  })
})

test('D14 milestone reproduces and fixes stable ordering and cancellation', async () => {
  await withLab('d14', async (root) => {
    const starterTest = ['test', 'starter-tests/Checks.csproj', '--nologo']
    const before = dotnet(root, starterTest, { status: 'nonzero' }).output
    assert.match(before, /Failed.*ListingFiltersBeforeStablePaging/)
    assert.match(before, /Failed.*CancelsPendingRepositoryRead/)
    const target = resolve(root, 'starter/ArticleService.cs')
    let source = await readFile(target, 'utf8')
    source = source
      .replace(
        'repository.ReadAsync(CancellationToken.None)',
        'repository.ReadAsync(token)',
      )
      .replace(
        '.OrderByDescending(a => a.Rank)',
        '.OrderByDescending(a => a.Rank).ThenBy(a => a.Id)',
      )
    await writeFile(target, source)
    dotnet(root, starterTest)
    dotnet(root, ['build', 'solution/Corporate.slnx', '--nologo'])
    dotnet(root, ['test', 'solution/Corporate.slnx', '--no-build', '--nologo'])
    const input = [
      'page 1 1',
      'page 2 1',
      'page 3 1',
      'page 1 3 RAZ',
      'cancel 1 2',
      'page 0 1',
      'edit 3 Routing mới',
      'page 1 3 mới',
      'quit',
      '',
    ].join('\n')
    const expected = [
      'Article Manager',
      '1 | Razor',
      '3 | Routing',
      'EMPTY',
      '1 | Razor',
      'CANCELED',
      'PAGE',
      'UPDATED',
      '3 | Routing mới',
    ].join('\n')
    assert.equal(
      dotnet(root, ['run', '--no-build', '--project', 'solution/Cli'], {
        input,
      }).output,
      expected,
    )
  })
})
