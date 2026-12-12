import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const baseUrl = process.env.BASELINE_URL ?? 'http://127.0.0.1:8000/index.html';
const outputDir = process.env.BASELINE_OUTPUT ?? 'baseline';
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 1024, height: 768 },
  { name: 'mobile', width: 390, height: 844 },
];

await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});

for (const viewport of viewports) {
  const page = await browser.newPage({ viewport });
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((image) => image.complete
      ? undefined
      : new Promise((resolve) => { image.addEventListener('load', resolve); image.addEventListener('error', resolve); })));
  });
  await page.screenshot({ path: `${outputDir}/${viewport.name}-full.png`, fullPage: true });
  await page.screenshot({ path: `${outputDir}/${viewport.name}-top.png` });
  await page.close();
}

await browser.close();
console.log(`Captured ${viewports.length * 2} baseline screenshots in ${outputDir}/`);
