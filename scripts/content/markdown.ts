import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkDirective from 'remark-directive'
import remarkGfm from 'remark-gfm'
import { toString } from 'mdast-util-to-string'
import type { RootContent } from 'mdast'
import { codeToTokens, type BundledLanguage } from 'shiki'
import { fail, samplePath, type Corpus } from './source'
import { fold, type SearchRecord } from '../../src/services/content/search'
import { lessonQuizzes, type ReadingLesson, type Sample } from '../../src/types/content'

export const requiredSections = [
  'overview',
  'theory',
  'comparison',
  'examples',
  'application',
  'exercises',
  'quiz',
  'debug',
  'summary',
]
const parser = unified().use(remarkParse).use(remarkDirective).use(remarkGfm)

export async function extractSample(
  root: string,
  sample: Sample,
  file: string,
) {
  const target = await samplePath(root, sample.path, file)
  const raw = (await readFile(target, 'utf8')).replace(/\r\n/g, '\n')
  if (!sample.region) return raw
  const lines = raw.split('\n')
  const start = lines.findIndex(
    (line) => line.trim() === '#region ' + sample.region,
  )
  if (start < 0) fail(file, 'region', 'missing ' + sample.region)
  let depth = 1
  for (let i = start + 1; i < lines.length; i++) {
    if (/^\s*#region\b/.test(lines[i])) depth++
    if (/^\s*#endregion\b/.test(lines[i]) && --depth === 0) {
      const region = lines.slice(start + 1, i)
      const indent = lines[start].match(/^\s*/)![0]
      return region
        .map((line) => line.startsWith(indent) ? line.slice(indent.length) : line)
        .join('\n')
    }
  }
  return fail(file, 'region', 'unterminated ' + sample.region)
}
async function highlight(code: string, language: string, file: string) {
  try {
    const { tokens } = await codeToTokens(code, {
      lang: language as BundledLanguage,
      themes: { light: 'github-light', dark: 'github-dark' },
    })
    return {
      type: 'code',
      language,
      code,
      lines: tokens.map((line) =>
        line.map((t) => ({ text: t.content, style: t.htmlStyle })),
      ),
    }
  } catch {
    return fail(file, 'language', 'unsupported code language ' + language)
  }
}
type Node = { type: string; [key: string]: unknown }

export function indexRecord(
  type: string,
  title: string,
  text: string,
  route: string,
): SearchRecord {
  return { type, title, text, normalized: fold(title + ' ' + text), route }
}
export interface LinkCheck {
  file: string
  lesson: string
  section?: string
}
export async function compileMarkdown(
  c: Corpus,
  l: ReadingLesson,
  snippets: Map<string, string>,
  links: LinkCheck[],
) {
  const file = c.lessons.get(l.id)!.file
  const ast = parser.parse(c.bodies.get(l.id)!)
  const sections: { id: string; title: string; text: string[] }[] = []
  const anchors = new Set<string>()
  const expected: Record<string, string[]> = {
    sample: l.sampleIds,
    exercise: l.exerciseIds,
    quiz: lessonQuizzes(l),
    compatibility: l.compatibilityIds,
  }
  const seen = new Set<string>()
  function localLink(url: string): string {
    if (/^https?:\/\//i.test(url)) {
      new URL(url)
      return url
    }
    let id = l.id,
      section: string | undefined
    if (url.startsWith('#/lesson/')) {
      const match = /^#\/lesson\/([a-z0-9-]+)(?:\?section=([a-z0-9-]+))?$/.exec(
        url,
      )
      if (!match) return fail(file, 'link', 'invalid ' + url)
      ;[, id, section] = match
    } else if (/^#[a-z][a-z0-9-]*$/.test(url)) section = url.slice(1)
    else if (/^(?:[.\w/-]+\.md)(?:#[a-z][a-z0-9-]*)?$/.test(url)) {
      const [name, anchor] = url.split('#')
      const dest = path.posix.join(path.posix.dirname(file), name)
      const target = [...c.lessons.values()].find((r) => r.file === dest)
      if (!target) return fail(file, 'link', 'missing ' + url)
      id = target.data.id
      section = anchor
    } else return fail(file, 'link', 'unsupported URL ' + url)
    links.push({ file, lesson: id, section })
    return '#/lesson/' + id + (section ? '?section=' + section : '')
  }
  async function render(n: RootContent, top = false): Promise<Node> {
    const body = () =>
      Promise.all(('children' in n ? n.children : []).map((ch) => render(ch)))
    switch (n.type) {
      case 'heading': {
        if (!top || n.depth === 1)
          return fail(
            file,
            'heading',
            'use top-level H2–H6 under the lesson title',
          )
        const match = /\s+\{#([a-z][a-z0-9-]*)\}$/.exec(toString(n))
        if (!match || anchors.has(match[1]))
          return fail(file, 'heading', 'missing or duplicate explicit anchor')
        anchors.add(match[1])
        const title = toString(n).replace(match[0], '')
        sections.push({ id: match[1], title, text: [] })
        return { type: 'heading', depth: n.depth, id: match[1], title }
      }
      case 'code':
        return highlight(n.value, n.lang ?? 'text', file)
      case 'text':
      case 'inlineCode':
        return { type: n.type, value: n.value }
      case 'paragraph':
      case 'emphasis':
      case 'strong':
      case 'blockquote':
      case 'listItem':
      case 'table':
      case 'tableRow':
      case 'tableCell':
      case 'delete':
        return { type: n.type, children: await body() }
      case 'list':
        return {
          type: 'list',
          ordered: n.ordered,
          start: n.start,
          children: await body(),
        }
      case 'break':
      case 'thematicBreak':
        return { type: n.type }
      case 'link':
        return { type: 'link', url: localLink(n.url), children: await body() }
      case 'containerDirective': {
        const kind = n.attributes?.kind ?? ''
        if (
          n.name !== 'callout' ||
          !['note', 'tip', 'warning', 'important', 'real-world'].includes(kind)
        )
          return fail(file, 'directive', 'unknown callout ' + kind)
        return { type: 'callout', kind, children: await body() }
      }
      case 'leafDirective': {
        const id = n.attributes?.id ?? ''
        if (!Object.hasOwn(expected, n.name) || !expected[n.name].includes(id))
          return fail(
            file,
            'directive',
            n.name + ' references undeclared ID ' + id,
          )
        seen.add(n.name + ':' + id)
        if (n.name === 'sample') {
          const code = snippets.get(id)!
          sections.at(-1)?.text.push(code)
          return {
            type: 'sample',
            id,
            block: await highlight(
              code,
              c.samples.get(id)!.data.language,
              file,
            ),
          }
        }
        return { type: n.name, id }
      }
      default:
        return fail(file, 'markdown', 'unsupported node ' + n.type)
    }
  }
  const nodes: Node[] = []
  for (const n of ast.children) {
    nodes.push(await render(n, true))
    if (n.type !== 'heading') sections.at(-1)?.text.push(toString(n))
  }
  if (!nodes.length) fail(file, 'body', 'empty lesson')
  if (l.kind === 'lesson')
    for (const id of requiredSections)
      if (!anchors.has(id)) fail(file, 'heading', 'missing #' + id)
  for (const [kind, ids] of Object.entries(expected))
    for (const id of ids)
      if (!seen.has(kind + ':' + id))
        fail(file, 'directive', 'missing ' + kind + ' ' + id)
  const route = '#/lesson/' + l.id
  const search = [
    indexRecord('lesson', l.title, l.tags.join(' '), route),
    ...sections.map((s) =>
      indexRecord(
        'section',
        s.title,
        s.text.join(' '),
        route + '?section=' + s.id,
      ),
    ),
  ]
  return { nodes, anchors, search }
}
