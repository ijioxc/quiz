// Update the two generated entry files after editing the catalog or Study Lab.
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const root = new URL('./', import.meta.url)
const lab = new URL('study-lab/', root)
const catalog = JSON.parse(await readFile(new URL('exams.json', root), 'utf8'))
await writeFile(new URL('catalog.js', root), `// Generated from exams.json by build.mjs.\nwindow.quizCatalog = ${JSON.stringify(catalog, null, 2)};\n`)

execFileSync(process.execPath, ['scripts/site.mjs', 'build'], { cwd: fileURLToPath(lab), stdio: 'inherit' })
const final = new URL('final/', root)
await mkdir(final, { recursive: true })
const html = await readFile(new URL('dist/index.html', lab), 'utf8')
await writeFile(new URL('index.html', final), html.replace('<body>', '<body data-quiz-home="../index.html">'))
console.log('Updated catalog.js and final/index.html')
