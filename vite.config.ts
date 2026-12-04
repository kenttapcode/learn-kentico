import { defineConfig } from 'vite'
import { courseContent } from './scripts/content/vite-plugin'

export default defineConfig({ base: './', plugins: [courseContent()] })
