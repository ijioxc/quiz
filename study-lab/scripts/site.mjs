import { createServer } from 'node:http'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { stripTypeScriptTypes } from 'node:module'
import { extname, join } from 'node:path'

const project = new URL('../', import.meta.url)
const source = name => new URL(name, project)
const browserModule = async name => {
  const code = await readFile(source(`src/${name}.ts`), 'utf8')
  return stripTypeScriptTypes(code, { mode: 'strip' }).replace(/(from\s+['"]\.\/[^'"]+)\.ts(['"])/g, '$1.js$2')
}

async function build() {
  const dir = source('dist/')
  await mkdir(dir, { recursive: true })
  const names = (await readdir(source('src/'))).filter(file => file.endsWith('.ts'))
  const entries = await Promise.all(names.map(async file => {
    const name = file.slice(0, -3)
    const code = (await browserModule(name)).replace(/(from\s+['"])\.\/([a-z-]+)\.js(['"])/g, '$1study-lab/$2$3')
    return [`study-lab/${name}`, `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`]
  }))
  const html = await readFile(source('index.html'), 'utf8')
  const css = await readFile(source('src/style.css'), 'utf8')
  const importMap = JSON.stringify({ imports: Object.fromEntries(entries) })
  await writeFile(new URL('index.html', dir), html
    .replace('<link rel="stylesheet" href="/assets/style.css">', () => `<style>\n${css}</style>`)
    .replace('<script type="module" src="/assets/main.js"></script>',
      () => `<script type="importmap">${importMap}</script>\n  <script type="module">import 'study-lab/main'</script>`))
  console.log('Built dist/index.html')
}

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' }

function serve() {
  const portFlag = process.argv.indexOf('--port')
  const port = portFlag >= 0 ? Number(process.argv[portFlag + 1]) : 4173
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid port')

  const server = createServer(async (req, res) => {
    try {
      const path = new URL(req.url ?? '/', 'http://127.0.0.1').pathname
      const moduleName = /^\/assets\/([a-z-]+)\.js$/.exec(path)?.[1]
      let contents
      let ext = extname(path)
      if (path === '/' || path === '/index.html') {
        contents = await readFile(source('index.html'))
        ext = '.html'
      } else if (path === '/assets/style.css') contents = await readFile(source(join('src', 'style.css')))
      else if (moduleName) contents = await browserModule(moduleName)
      else {
        res.writeHead(404).end()
        return
      }
      res.writeHead(200, { 'Content-Type': `${types[ext]}; charset=utf-8`, 'Cache-Control': 'no-store' })
      res.end(req.method === 'HEAD' ? undefined : contents)
    } catch (error) {
      res.writeHead(error.code === 'ENOENT' ? 404 : 500).end()
      if (error.code !== 'ENOENT') console.error(error)
    }
  })
  server.on('error', error => {
    console.error(`無法啟動 http://127.0.0.1:${port}/（${error.code ?? error.message}）`)
    process.exitCode = 1
  })
  server.listen(port, '127.0.0.1', () => console.log(`期末習題室 http://127.0.0.1:${port}/`))
}

if (process.argv[2] === 'build') await build()
else serve()
