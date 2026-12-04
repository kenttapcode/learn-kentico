import { compileContent } from './compile'

try {
  const assets = await compileContent(
    process.cwd(),
    process.argv.includes('--release'),
  )
  console.log('Content OK · ' + assets.size + ' static JSON artifacts')
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
