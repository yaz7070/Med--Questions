// Make a one-page PDF of every flowchart: the whole map on one long page at desktop width, light colours.
// One page keeps each branch whole, so it zooms well on a tablet and prints with "Fit to page".
// Run from the repo root after a map changes: node scripts/maps/make_pdfs.cjs
// Writes quartz/static/downloads/maps/<slug>.pdf. Needs Playwright with Chromium.
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..", "..");
const items = fs.readFileSync(path.join(root, "scripts", "items.py"), "utf8");
const slugs = [...items.matchAll(/\[\s*\d,\s*"([^"]+)",[^\]]*?"flow",/gs)].map(m => m[1]);
(async () => {
  const out = path.join(root, "quartz", "static", "downloads", "maps");
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ colorScheme: "light", viewport: { width: 1360, height: 900 } });
  for (const slug of slugs) {
    await page.goto("file://" + path.join(root, "quartz", "static", "pages", slug + ".html"), { waitUntil: "networkidle" });
    await page.evaluate(() => { document.documentElement.setAttribute("data-theme", "light"); document.querySelectorAll("details").forEach(d => d.open = true); return document.fonts.ready; });
    await page.evaluate(() => { const s = document.getElementById("nx-print"); if (s) s.remove(); });
    const h = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight));
    await page.addStyleTag({ content: `.nx-tools{display:none!important} *{-webkit-print-color-adjust:exact;print-color-adjust:exact} @page{size:1360px ${h + 40}px;margin:0}` });
    await page.pdf({ path: path.join(out, slug + ".pdf"), preferCSSPageSize: true, printBackground: true, pageRanges: "1" });
    console.log("pdf", slug);
  }
  await browser.close();
})();
