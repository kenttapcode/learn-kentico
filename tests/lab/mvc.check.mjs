import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { randomBytes, randomInt } from 'node:crypto'
import { browser, command, start, withZip } from './web-helpers.mjs'

async function waitForLog(app, expression) {
  for (let i = 0; i < 30 && !expression.test(app.logs()); i++)
    await new Promise((resolve) => setTimeout(resolve, 100))
  assert.match(app.logs(), expression)
}

test('D15 packaged Home uses M02 and renders before the response returns', async () => {
  await withZip('d15', async (root) => {
    const project = 'm03/starter/Web'
    command(root, 'dotnet', ['build', project, '--nologo'])
    const app = await start(root, project)
    try {
      const response = await fetch(app.url)
      assert.equal(response.status, 200)
      assert.match(response.headers.get('content-type'), /^text\/html/)
      const html = await response.text()
      assert.match(html, /data-id="1">Razor[\s\S]*data-id="3">Routing/)
      assert.doesNotMatch(html, /data-id="2"/)
      await waitForLog(
        app,
        /MVC (\S+) 1 request[\s\S]*MVC \1 2 HomeController.Index[\s\S]*MVC \1 3 Razor Index[\s\S]*MVC \1 4 response 200/,
      )
    } finally {
      await app.stop()
    }
  })
})

test('D21 solution routes, binds, validates and redirects', async () => {
  await withZip('d21', async (root) => {
    const project = 'm03/solution/Web'
    command(root, 'dotnet', ['build', project, '--nologo'])
    const app = await start(root, project)
    try {
      const web = browser(app.url)
      for (const path of ['/', '/about', '/articles', '/articles/1']) {
        const response = await web.request(path)
        assert.equal(response.status, 200, path)
        assert.match(response.body, /Điều hướng chính/)
      }
      for (const path of [
        '/articles/2',
        '/articles/99',
        '/articles/abc',
        '/articles/0',
      ])
        assert.equal((await web.request(path)).status, 404, path)
      assert.equal((await web.request('/articles?page=abc')).status, 400)
      const exact = (await web.request('/articles?q=raz')).body
      assert.match(exact, /href="\/articles\/1">Razor/)
      assert.doesNotMatch(exact, /data-id="3"/)
      assert.match(
        (await web.request('/articles?q=xxy')).body,
        /<h1>Articles<\/h1>[\s\S]*Không có bài phù hợp/,
      )
      const path = '/articles/1/edit'
      const title = 'A'.repeat(121)
      assert.equal(
        (await web.request(path, { Title: 'Missing token' })).status,
        400,
      )
      const invalid = await web.submit(path, { Title: title })
      assert.equal(invalid.status, 200)
      assert.match(invalid.body, /tối đa 120/)
      assert.ok(invalid.body.includes(title))
      assert.match((await web.request('/articles/1')).body, /<h1>Razor<\/h1>/)
      const valid = await web.submit(path, { Title: 'Razor mới' })
      assert.equal(valid.status, 302)
      assert.equal(valid.location, '/articles/1')
      for (let i = 0; i < 2; i++)
        assert.match(
          (await web.request(valid.location)).body,
          /<h1>Razor mới<\/h1>/,
        )
    } finally {
      await app.stop()
    }
  })
})

for (const day of ['d16', 'd17', 'd18', 'd19', 'd20']) {
  test(day + ' practice ZIP builds before edits', async () => {
    await withZip(day, async (root) => {
      const project = 'm03/practice/Web'
      command(root, 'dotnet', ['build', project, '--nologo'])
      if (day !== 'd18' && day !== 'd20') return
      const file = (name) => join(root, project, name)
      const models = file('Models.cs')
      const controller = file('Controllers/ArticlesController.cs')
      const exercise = async (id) => JSON.parse(await readFile('dist/content/exercises/' + id + '.json', 'utf8'))
      let code = await readFile(controller, 'utf8')
      if (day === 'd18') {
        const { solution } = await exercise('ex18-bind')
        const [model, action] = solution.split('// Controllers/ArticlesController.cs')
        await writeFile(models, await readFile(models, 'utf8') + '\n' + model)
        code = code.replace(/(#region listing-binding)[\s\S]*?(#endregion)/, (_, a, b) => a + '\n' + action + '\n' + b)
      } else {
        const { solution } = await exercise('ex20-invalid')
        const [model, check] = solution.split('// Controllers/ArticlesController.cs, trước khi gọi store.Rename')
        const modelSource = await readFile(models, 'utf8')
        await writeFile(models, modelSource.slice(0, modelSource.indexOf('public sealed class EditTitle')) + model)
        code = code.replace('// Kiểm ModelState trước khi ghi.', check.trim())
      }
      await writeFile(controller, code)
      command(root, 'dotnet', ['build', project, '--nologo'])
      const app = await start(root, project)
      try {
        const web = browser(app.url)
        if (day === 'd18') {
          assert.equal((await web.request('/articles?page=abc')).status, 400)
          const valid = await web.request('/articles?q=raz&page=1')
          assert.equal(valid.status, 200)
          assert.match(valid.body, /data-id="1"/)
          assert.doesNotMatch(valid.body, /data-id="3"/)
        } else {
          const invalid = await web.submit('/articles/1/edit', { Title: 'A'.repeat(121) })
          assert.equal(invalid.status, 200)
          assert.match(invalid.body, /120/)
          assert.ok(invalid.body.includes('A'.repeat(121)))
          assert.match((await web.request('/articles/1')).body, /<h1>Razor<\/h1>/)
        }
      } finally {
        await app.stop()
      }
    })
  })
}

const server = process.env.P6_SQL_SERVER
const sqlUser = process.env.P6_SQL_USER
const connectionValue = (value) => '"' + value.replaceAll('"', '""') + '"'
test(
  'D28 checks SQL, EF migration, auth, validation, restart and targeted delete',
  { skip: !server && 'Set P6_SQL_SERVER to the dedicated SQL lab instance' },
  async () => {
    const sqlPassword = process.env.SQLCMDPASSWORD
    if (sqlUser) assert.ok(sqlPassword, 'Set SQLCMDPASSWORD for P6_SQL_USER')
    await withZip('d28', async (root) => {
      const sql = (database, ...args) =>
        command(root, 'sqlcmd', [
          '-S',
          server,
          ...(sqlUser ? ['-U', sqlUser] : ['-E']),
          '-C',
          '-b',
          '-h',
          '-1',
          '-W',
          '-d',
          database,
          ...args,
        ])
      sql('master', '-i', 'data/create-lab-databases.sql')
      const tables = sql(
        'CorporateSqlLab',
        '-Q',
        "SET NOCOUNT ON; SELECT COUNT(*) FROM sys.tables WHERE name IN ('Articles','Categories');",
      ).trim()
      if (tables === '0')
        sql('CorporateSqlLab', '-i', 'm04/sql/01-schema-seed.sql')
      assert.match(
        sql('CorporateSqlLab', '-i', 'm04/sql/02-counts.sql'),
        /Web 2\s+CMS 0\s+News 0/,
      )
      const authentication = sqlUser
        ? 'User ID=' +
          connectionValue(sqlUser) +
          ';Password=' +
          connectionValue(sqlPassword)
        : 'Integrated Security=True'
      const connection =
        'Server=' +
        connectionValue(server) +
        ';Database=CorporateMvcLab;' +
        authentication +
        ';TrustServerCertificate=True'
      const editorSecret = randomBytes(20).toString('hex')
      const readerSecret = randomBytes(20).toString('hex')
      const env = {
        ConnectionStrings__Corporate: connection,
        LabAccounts__EditorPassword: editorSecret,
        LabAccounts__ReaderPassword: readerSecret,
      }
      const project = 'm04/solution/Web'
      command(root, 'dotnet', ['build', project, '--nologo'])
      command(
        root,
        'dotnet',
        ['run', '--no-build', '--project', project, '--', '--migrate'],
        env,
      )
      command(root, 'dotnet', ['test', 'm04/solution/Checks', '--nologo'])
      assert.match(
        sql(
          'CorporateMvcLab',
          '-Q',
          'SET NOCOUNT ON; SELECT MigrationId FROM dbo.__EFMigrationsHistory;',
        ),
        /InitialLab/,
      )
      assert.match(
        command(
          root,
          'dotnet',
          ['run', '--no-build', '--project', project, '--', '--show-query'],
          env,
        ),
        /WHERE.+Published[\s\S]*ORDER BY.+Rank.*DESC.+Id/,
      )

      const id = randomInt(40001, 2000000000)
      const edit = '/editor/articles/' + id + '/edit'
      const seedEdit = '/editor/articles/1/edit'
      const login = (web, Username, Password) =>
        web.submit('/account/login', { Username, Password })
      let app = await start(root, project, env)
      try {
        const guest = browser(app.url)
        const listing = await guest.request('/articles')
        assert.equal(listing.status, 200)
        assert.match(listing.body, /Web \(2\)[\s\S]*CMS \(0\)[\s\S]*News \(0\)/)
        assert.match(listing.body, /data-id="1"/)
        assert.doesNotMatch(listing.body, /data-id="2"/)
        assert.match(
          (await guest.request(seedEdit)).location,
          /\/account\/login/,
        )
        await guest.request('/')
        await waitForLog(
          app,
          /Request (\S+) start[\s\S]*Action \1 before[\s\S]*Action \1 after ViewResult[\s\S]*MVC \1 3 Razor Index[\s\S]*Request \1 end 200/,
        )
        assert.ok(!app.logs().includes(connection))

        const reader = browser(app.url)
        assert.equal((await login(reader, 'reader', readerSecret)).status, 302)
        assert.match((await reader.request('/account')).body, /phiên: 1/)
        assert.match((await reader.request('/account')).body, /phiên: 2/)
        let denied = await reader.request(seedEdit)
        assert.match(denied.location, /\/account\/denied/)
        assert.equal((await reader.request('/account/denied')).status, 403)

        const editor = browser(app.url)
        assert.equal((await login(editor, 'editor', editorSecret)).status, 302)
        assert.equal((await editor.request(edit)).status, 404)
        assert.equal((await editor.request(seedEdit)).status, 200)
        const create = '/editor/articles/new'
        assert.equal(
          (
            await editor.submit(create, {
              Id: id,
              Title: 'Bản nháp',
              CategoryId: 1,
            })
          ).status,
          302,
        )
        assert.equal(
          (await editor.request(edit, { Title: 'Missing token' })).status,
          400,
        )
        const invalid = await editor.submit(edit, { Title: '' })
        assert.equal(invalid.status, 200)
        assert.match(invalid.body, /Hãy nhập tiêu đề/)
        assert.match((await editor.request(edit)).body, /value="Bản nháp"/)
        assert.equal(
          (await editor.submit(edit, { Title: 'Đã sửa tiếng Việt' })).status,
          302,
        )

        await app.stop()
        app = await start(root, project, {
          ...env,
          ASPNETCORE_ENVIRONMENT: 'Production',
        })
        const after = browser(app.url)
        assert.equal((await login(after, 'editor', editorSecret)).status, 302)
        assert.match(
          (await after.request(edit)).body,
          /value="Đã sửa tiếng Việt"/,
        )
        assert.equal(
          (await after.submit('/editor/articles/' + id + '/delete', {}, edit))
            .status,
          302,
        )
        assert.equal((await after.request(edit)).status, 404)
        assert.match(
          (await after.request('/articles/1')).body,
          /<h1>Razor<\/h1>/,
        )
      } finally {
        await app.stop()
      }

      const unavailable = await start(root, project, {
        ...env,
        ASPNETCORE_ENVIRONMENT: 'Production',
        ConnectionStrings__Corporate:
          'Server=tcp:127.0.0.1,1;Database=CorporateMvcLab;Integrated Security=True;Connect Timeout=1;ConnectRetryCount=0',
      })
      try {
        const response = await browser(unavailable.url).request('/')
        assert.equal(response.status, 500)
        assert.match(response.body, /Không thể hoàn tất yêu cầu/)
        assert.doesNotMatch(
          response.body,
          /SqlException|StackTrace|ConnectionStrings|tcp:127/,
        )
      } finally {
        await unavailable.stop()
      }
    })
  },
)
