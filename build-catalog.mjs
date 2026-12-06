// Regenerate catalog.js from exams.json so midterm.html also lists subjects when opened from disk (file://).
import { readFile, writeFile } from 'node:fs/promises'
const root = new URL('./', import.meta.url)
const catalog = JSON.parse(await readFile(new URL('exams.json', root), 'utf8'))
await writeFile(new URL('catalog.js', root), `// Generated from exams.json by build-catalog.mjs.\nwindow.quizCatalog = ${JSON.stringify(catalog, null, 2)};\n`)
console.log('Updated catalog.js')
