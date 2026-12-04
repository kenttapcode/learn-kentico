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
  return zipSync(entries, { mtime: new Date(2000, 0, 1), level: 6 })
}
