export interface SearchRecord {
  type: string
  title: string
  text: string
  normalized: string
  route: string
  week?: number
  day?: number
}
export function fold(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/đ/g, 'd')
}
export function search(records: SearchRecord[], query: string) {
  const term = fold(query.trim())
  if (!term) return []
  function rank(record: SearchRecord) {
    const title = fold(record.title)
    if (title === term) return 0
    if (title.includes(term)) return record.type === 'section' ? 2 : 1
    if (
      /^[a-z][\w]*$/.test(term) &&
      record.normalized.split(/[^\p{L}\p{N}_]+/u).includes(term)
    )
      return 2
    return 3
  }
  return records
    .filter((record) => record.normalized.includes(term))
    .map((record) => ({ record, rank: rank(record) }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ record }) => record)
}
