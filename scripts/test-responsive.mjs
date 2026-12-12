import { chromium } from 'playwright';

const baseUrl = process.env.TEST_URL ?? 'http://127.0.0.1:4173/';
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 1024, height: 768 },
  { name: 'mobile', width: 390, height: 844 },
];
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});

for (const viewport of viewports) {
  const page = await browser.newPage({ viewport });
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  const missing = await page.evaluate(() => ['#home', '#about', '#services', '#works', '#client-review-main', '#contact-section', '#footer-section']
    .filter((selector) => !document.querySelector(selector)));
  if (missing.length) throw new Error(`${viewport.name}: missing sections ${missing.join(', ')}`);

  const responsiveState = await page.evaluate(() => ({
    mobileNav: getComputedStyle(document.querySelector('.mobile-bottom-nav')).display,
    desktopNav: getComputedStyle(document.querySelector('.nav')).display,
    horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
  }));
  if (responsiveState.horizontalOverflow) throw new Error(`${viewport.name}: horizontal overflow detected`);
  if (viewport.width <= 600 && responsiveState.mobileNav !== 'flex') throw new Error(`${viewport.name}: mobile nav hidden`);
  if (viewport.width > 600 && responsiveState.desktopNav === 'none') throw new Error(`${viewport.name}: desktop nav hidden`);
  await page.close();
}

await browser.close();
console.log('Responsive section, navigation, and overflow checks passed');
