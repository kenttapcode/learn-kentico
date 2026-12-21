import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { unzipSync } from 'fflate'
import { compileContent } from './compile'

const root = path.resolve('.')
const dist = path.join(root, 'dist')
const labs = new Map<string, Uint8Array>()
const json = await compileContent(root, true, (name, bytes) =>
  labs.set(name, bytes),
)

// Scan recognizable credential formats without including potential values in diagnostics.
const credential =
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:gh[pousr]_[a-z0-9]{36,}|github_pat_[a-z0-9_]{40,}|AKIA[A-Z0-9]{16}|sk-proj-[a-z0-9_-]{35,})\b/i
function verifyText(name: string, bytes: Uint8Array) {
  if (credential.test(Buffer.from(bytes).toString('utf8')))
    throw Error('Recognizable credential format in ' + name)
}

async function* listFiles(directory: string): AsyncGenerator<string> {
  const entries = await readdir(path.join(dist, directory), {
    withFileTypes: true,
  })
  for (const entry of entries) {
    const name = path.posix.join(directory, entry.name)
    if (entry.isDirectory()) yield* listFiles(name)
    else if (entry.isFile()) yield name
    else throw Error('Expected a regular release file: ' + name)
  }
}

const seen = new Set<string>()
let archiveEntries = 0
for await (const name of listFiles('')) {
  const bytes = await readFile(path.join(dist, name))
  if (labs.has(name)) {
    if (!bytes.equals(labs.get(name)!))
      throw Error('Archive differs from its lab allowlist: ' + name)
    for (const [entry, content] of Object.entries(unzipSync(bytes))) {
      archiveEntries++
      if (
        !/^(?:[\w-]+\/)*[\w-]+(?:\.[\w-]+)*\.(?:md|cs|csproj|slnx|json|sql|cshtml|css|png)$/.test(
          entry,
        )
      )
        throw Error('Unexpected archive entry: ' + name + ' · ' + entry)
      if (!entry.endsWith('.png')) verifyText(name + ' · ' + entry, content)
    }
  } else if (json.has(name)) {
    if (bytes.toString('utf8') !== json.get(name))
      throw Error('Stale compiled content: ' + name)
    verifyText(name, bytes)
  } else if (
    name === 'index.html' ||
    /^assets\/[\w-]+\.(?:js|css)$/.test(name)
  ) {
    verifyText(name, bytes)
  } else {
    throw Error('Unexpected release file: ' + name)
  }
  seen.add(name)
}
for (const expected of ['index.html', ...json.keys(), ...labs.keys()]) {
  if (!seen.has(expected)) throw Error('Missing release file: ' + expected)
}
console.log(
  'Release OK · ' +
    seen.size +
    ' files · ' +
    labs.size +
    ' lab archive(s) · ' +
    archiveEntries +
    ' archive entries',
)
