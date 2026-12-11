import { chromium } from 'playwright'; import fs from 'fs'
const AXE = fs.readFileSync('./node_modules/axe-core/axe.min.js', 'utf8')
const b = await chromium.launch({ executablePath: process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-mac-x64/chrome-headless-shell' })
for (const [name, url] of [['Nov 12 (live)', 'http://localhost:4174/'], ['this release', 'http://localhost:4173/']]) {
  const p = await (await b.newContext({ viewport: { width: 1920, height: 1080 } })).newPage()
  await p.goto(url, { waitUntil: 'networkidle' }); await p.addScriptTag({ content: AXE })
  const v = await p.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa'] } })).violations.map(v => `${v.id}(${v.nodes.length})`))
  console.log(name.padEnd(14), v.join(', '))
}
console.log('axe-core', JSON.parse(fs.readFileSync('./node_modules/axe-core/package.json')).version); await b.close()
