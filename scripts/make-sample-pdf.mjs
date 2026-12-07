// Builds public/sample/lthc-sample.pdf from scripts/sample-content.txt (made-up content in the
// site's <begin:...>/<end:...> tag format). The site reads it in local sample mode.
// Run: node scripts/make-sample-pdf.mjs   (needs Playwright: npx playwright install chromium)
import fs from 'node:fs'
import { chromium } from 'playwright'

const text = fs.readFileSync(new URL('./sample-content.txt', import.meta.url), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const html = `<pre style="font: 7px monospace; white-space: pre">${esc(text)}</pre>`

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setContent(html)
await page.pdf({ path: new URL('../public/sample/lthc-sample.pdf', import.meta.url).pathname, format: 'Letter', landscape: true })
await browser.close()
console.log('wrote public/sample/lthc-sample.pdf')
