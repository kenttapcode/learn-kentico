import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { zipSync } from 'fflate'
import type { Lesson } from '../../src/types/content'
import { samplePath } from './source'

export async function archiveLab(
  root: string,
  lab: NonNullable<Lesson['lab']>,
  file: string,
) {
  const entries: Record<string, Uint8Array> = {
    'global.json': await readFile(path.join(root, 'global.json')),
  }
  for (const name of lab.files) {
    entries[name] = await readFile(
      await samplePath(root, lab.directory + '/' + name, file),
    )
  }
  if (lab.practice) {
    const { from, to, replacements } = lab.practice
    const originals = lab.files.filter((name) => name.startsWith(from + '/'))
    if (!originals.length) throw Error(file + ': empty practice project')
    for (const key of Object.keys(replacements))
      if (!originals.includes(from + '/' + key)) throw Error(file + ': unknown practice file ' + key)
    for (const original of originals) {
      const relative = original.slice(from.length + 1)
      const replacement = replacements[relative]
      if (replacement === null) continue
      const destination = to + '/' + relative
      if (destination in entries) throw Error(file + ': duplicate practice file ' + destination)
      entries[destination] = replacement
        ? await readFile(await samplePath(root, lab.directory + '/' + replacement, file))
        : entries[original]
    }
  }
  return zipSync(entries, { mtime: new Date(2000, 0, 1), level: 6 })
}
