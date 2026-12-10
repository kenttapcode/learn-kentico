import type { Manifest } from '../../types/content'

export async function loadManifest(signal: AbortSignal): Promise<Manifest> {
  const response = await fetch(
    import.meta.env.BASE_URL + 'content/manifest.json',
    { signal },
  )
  if (!response.ok) throw new Error('HTTP ' + response.status)
  return response.json() as Promise<Manifest>
}

export function readingOrder(m: Manifest) {
  return [...m.primers, ...m.days]
}

export function lessonGroups(m: Manifest) {
  return [
    ...(m.primers.length ? [{
      id: 'intro', number: 0, title: 'Nhập môn C#', label: 'Trước tuần 1',
      outcomes: ['Bốn buổi thực hành từ JavaScript và TypeScript sang C#, mỗi buổi 45 phút.'],
      days: m.primers,
    }] : []),
    ...m.weeks.map((w) => ({
      ...w, label: 'Tuần ' + w.number,
      days: m.days.filter((d) => d.weekId === w.id),
    })),
  ]
}
