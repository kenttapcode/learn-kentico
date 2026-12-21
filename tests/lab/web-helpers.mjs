import assert from 'node:assert/strict'
import { mkdtemp, mkdir, rm, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve, basename, sep } from 'node:path'
import { tmpdir } from 'node:os'
import { spawn, spawnSync } from 'node:child_process'
import { unzipSync } from 'fflate'

export async function withZip(day, check) {
  const root = await mkdtemp(resolve(tmpdir(), 'kentico-mvc-'))
  try {
    const prefix = day + '/'
    const files = unzipSync(await readFile('dist/content/labs/kentico-labs.zip'), {
      filter: ({ name }) => name.startsWith(prefix),
    })
    assert.ok(files[prefix + 'global.json'], 'Missing lab ' + day)
    for (const [name, data] of Object.entries(files)) {
      const destination = resolve(root, name.slice(prefix.length))
      assert.ok(destination.startsWith(root + sep))
      await mkdir(dirname(destination), { recursive: true })
      await writeFile(destination, data)
    }
    await check(root, Object.keys(files).map((name) => name.slice(prefix.length)))
  } finally {
    assert.equal(dirname(resolve(root)), resolve(tmpdir()))
    assert.ok(basename(root).startsWith('kentico-mvc-'))
    await rm(root, { recursive: true, force: true, maxRetries: 4 })
  }
}

export function command(root, bin, args, env = {}) {
  const result = spawnSync(bin, args, {
    cwd: root,
    env: { ...process.env, DOTNET_CLI_UI_LANGUAGE: 'en-US', ...env },
    encoding: 'utf8',
    timeout: 90000,
  })
  assert.ifError(result.error)
  assert.equal(result.status, 0, result.stdout + result.stderr)
  return result.stdout
}

export async function start(
  root,
  project,
  env = {},
  assembly = 'CorporateMvc',
  output = 'bin/Debug/net10.0',
) {
  const dll = resolve(root, project, output, assembly + '.dll')
  const child = spawn('dotnet', [dll, '--urls', 'http://127.0.0.1:0'], {
    cwd: resolve(root, project),
    env: { ...process.env, ASPNETCORE_ENVIRONMENT: 'Development', ...env },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let logs = ''
  const stop = async () => {
    if (!child.pid || child.exitCode !== null || child.signalCode !== null)
      return
    await new Promise((resolve) => {
      child.once('close', resolve)
      child.kill()
    })
  }
  try {
    const url = await new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(Error('MVC startup timed out\n' + logs)),
        25000,
      )
      const collect = (part) => {
        logs += part.toString()
        const address = logs.match(
          /Now listening on: (http:\/\/127\.0\.0\.1:\d+)/,
        )
        if (address) {
          clearTimeout(timer)
          resolve(address[1])
        }
      }
      child.stdout.on('data', collect)
      child.stderr.on('data', collect)
      child.once('error', (error) => {
        clearTimeout(timer)
        reject(error)
      })
      child.once('exit', (code) => {
        clearTimeout(timer)
        reject(Error('MVC exited ' + code + '\n' + logs))
      })
    })
    return { url, logs: () => logs, stop }
  } catch (error) {
    await stop()
    throw error
  }
}

export function browser(url) {
  const cookies = new Map()
  async function request(path, form) {
    const cookie = [...cookies.values()].join('; ')
    const headers = cookie ? { Cookie: cookie } : {}
    const response = await fetch(url + path, {
      redirect: 'manual',
      headers,
      ...(form ? { method: 'POST', body: new URLSearchParams(form) } : {}),
    })
    for (const item of response.headers.getSetCookie()) {
      const pair = item.split(';')[0]
      cookies.set(pair.split('=')[0], pair)
    }
    const body = (await response.text()).replace(
      /&#x([a-f0-9]+);/gi,
      (_, code) => String.fromCodePoint(parseInt(code, 16)),
    )
    return {
      status: response.status,
      location: response.headers.get('location'),
      body,
    }
  }
  async function getToken(path) {
    const response = await request(path)
    assert.equal(response.status, 200, response.body)
    const token = response.body.match(
      /name="__RequestVerificationToken"[^>]*value="([^"]+)"/,
    )?.[1]
    assert.ok(token, 'form rendered with token')
    return token
  }
  return {
    request,
    getToken,
    submit: async (path, input, formPath = path) =>
      request(path, {
        ...input,
        __RequestVerificationToken: await getToken(formPath),
      }),
  }
}
