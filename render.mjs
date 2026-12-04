// Build-time renderer: screenshots poster.html at 1024x1024 into entry.png.
// Run with: node render.mjs   (uses the shared Playwright install via node_modules)
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
await page.goto('file://' + path.join(here, 'poster.html'));
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(here, 'entry.png') });
await browser.close();
console.log('wrote entry.png');
