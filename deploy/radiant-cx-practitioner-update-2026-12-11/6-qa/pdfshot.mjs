import { chromium } from 'playwright'; import fs from 'fs'; import { pdfText } from './pdftext.mjs'
const [pdfPath, outPrefix] = process.argv.slice(2)
const b = await chromium.launch({ executablePath: process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-mac-x64/chrome-headless-shell' })
const p = await (await b.newContext({ viewport: { width: 900, height: 1300 } })).newPage()
await p.setContent('<html><body style="margin:0;background:#888"><canvas id="c"></canvas></body></html>')
await p.addScriptTag({ path: './node_modules/pdfjs-dist/legacy/build/pdf.min.mjs', type: 'module' }).catch(() => {})
const data = fs.readFileSync(pdfPath).toString('base64')
const worker = fs.readFileSync('./node_modules/pdfjs-dist/legacy/build/pdf.worker.min.mjs', 'utf8')
const lib = fs.readFileSync('./node_modules/pdfjs-dist/legacy/build/pdf.min.mjs', 'utf8')
const pages = await p.evaluate(async ({ data, lib, worker }) => {
  const mod = await import(URL.createObjectURL(new Blob([lib], { type: 'text/javascript' })))
  mod.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob([worker], { type: 'text/javascript' }))
  const doc = await mod.getDocument({ data: Uint8Array.from(atob(data), c => c.charCodeAt(0)) }).promise
  window.__doc = doc
  const hits = []
  for (let i = 1; i <= doc.numPages; i++) {
    const t = (await (await doc.getPage(i)).getTextContent()).items.map(x => x.str).join(' ')
    if (/Dimension by dimension|Focus area/.test(t)) hits.push(i)
  }
  return { n: doc.numPages, hits }
}, { data, lib, worker })
console.log(pages)
for (const i of pages.hits) {
  await p.evaluate(async (i) => {
    const page = await window.__doc.getPage(i); const vp = page.getViewport({ scale: 1.5 })
    const c = document.getElementById('c'); c.width = vp.width; c.height = vp.height
    await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise
  }, i)
  await p.locator('#c').screenshot({ path: `${outPrefix}-p${i}.png` })
}
await b.close()
