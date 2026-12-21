import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { zipSync } from 'fflate'
import type { Lesson, ReadingLesson } from '../../src/types/content'
import { samplePath, type RecordOf } from './source'

async function labFiles(
  root: string,
  lab: NonNullable<Lesson['lab']>,
  file: string,
) {
  const entries: Record<string, Uint8Array> = {}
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
  return entries
}

export async function archiveCourseLabs(
  root: string,
  lessons: Iterable<RecordOf<ReadingLesson>>,
) {
  const entries: Record<string, Uint8Array> = {}
  const guide = [
    '# Kentico Lab · Bộ thực hành cả khóa',
    '',
    'Giải nén một lần. Mở thư mục ghi ở đầu bài rồi mở terminal tại đó, cạnh global.json.',
    'Ví dụ, với Tuần 1 / Ngày 2, mở d02 và chạy `dotnet run`.',
    'Mỗi thư mục có mã khởi đầu riêng. Khi làm lại, giải nén thư mục đó sang chỗ khác để giữ bài đã sửa.',
    '',
  ]
  let sdk: Uint8Array | undefined
  for (const { data: lesson, file } of lessons) {
    const { id, lab } = lesson
    if (!lab) continue
    sdk ??= await readFile(path.join(root, 'global.json'))
    entries[id + '/global.json'] = sdk
    const files = await labFiles(root, lab, file)
    for (const [name, bytes] of Object.entries(files))
      entries[id + '/' + name] = bytes
    guide.push('- [' + id + '/](' + id + '/) · ' + lesson.title)
  }
  if (!sdk) return
  entries['README.md'] = new TextEncoder().encode(guide.join('\n') + '\n')
  return zipSync(entries, { mtime: new Date(2000, 0, 1), level: 6 })
}
