import path from 'node:path'
import type { Plugin } from 'vite'
import { compileContent } from './compile'

export function courseContent(): Plugin {
  let root: string
  let release = false
  return {
    name: 'course-content',
    configResolved(config) {
      root = config.root
      release = config.mode === 'release'
    },
    async generateBundle() {
      for (const [fileName, source] of await compileContent(
        root,
        release,
        (fileName, source) =>
          this.emitFile({ type: 'asset', fileName, source }),
      ))
        this.emitFile({ type: 'asset', fileName, source })
    },
    configureServer(server) {
      let result: ReturnType<typeof compileContent> | undefined
      const binaries = new Map<string, Uint8Array>()
      for (const dir of ['content', 'samples'])
        server.watcher.add(path.join(root, dir))
      server.watcher.on('all', (_event, file) => {
        const rel = path.relative(root, file).split(path.sep)[0]
        if (rel === 'content' || rel === 'samples') {
          result = undefined
          binaries.clear()
          server.ws.send({ type: 'full-reload' })
        }
      })
      server.middlewares.use(async (req, res, next) => {
        const name = (req.url ?? '').split('?')[0].slice(1)
        if (!name.startsWith('content/') || !/\.(json|zip)$/.test(name))
          return next()
        try {
          result ??= compileContent(root, false, (file, bytes) =>
            binaries.set(file, bytes),
          )
          const asset = (await result).get(name) ?? binaries.get(name)
          res.statusCode = asset === undefined ? 404 : 200
          res.setHeader(
            'Content-Type',
            name.endsWith('.zip')
              ? 'application/zip'
              : 'application/json; charset=utf-8',
          )
          res.end(asset ?? 'null')
        } catch (e) {
          next(e)
        }
      })
    },
  }
}
