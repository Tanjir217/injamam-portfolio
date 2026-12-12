import { chromium } from 'playwright';

const baseUrl = process.env.TEST_URL ?? 'http://127.0.0.1:4173/';
const scriptURL = 'https://script.google.com/macros/s/AKfycbz95jTdrEb9u8DLhHKe6DY3tCSiI_wIuySZ10UOnlM9XWl1kaY0EtS94qlHLurbqvT6Fw/exec';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.route(scriptURL, (route) => route.fulfill({ status: 200, body: '' }));
await page.goto(baseUrl, { waitUntil: 'networkidle' });

await page.locator('#menu-btn').click();
if (!(await page.locator('#dropdown-menu').evaluate((element) => element.classList.contains('dropdown-visible')))) {
  throw new Error('Dropdown did not open');
}
await page.locator('#dropdown-menu a[href="#about"]').click();
if (!(await page.locator('#dropdown-menu').evaluate((element) => element.classList.contains('dropdown-hidden')))) {
  throw new Error('Dropdown did not close after link click');
}

await page.locator('#view-projects-btn').click();
await page.waitForTimeout(500);
if ((await page.evaluate(() => window.scrollY)) < 100) throw new Error('View projects did not scroll');

await page.evaluate(() => window.scrollTo(0, 0));
const popupPromise = page.waitForEvent('popup');
await page.locator('#cv-btn').click();
const popup = await popupPromise;
if (!popup.url().includes('Injamamul%20Hoq.pdf')) throw new Error(`CV opened unexpected URL: ${popup.url()}`);
await popup.close();

await page.evaluate(() => window.scrollTo(0, 700));
await page.waitForTimeout(100);
if (!(await page.locator('#menu-btn').evaluate((element) => element.classList.contains('floating-btn')))) {
  throw new Error('Desktop floating menu did not activate');
}

await page.locator('#contactForm input[name="Name"]').fill('Baseline Test');
await page.locator('#contactForm input[name="Email"]').fill('baseline@example.com');
await page.locator('#contactForm textarea[name="Message"]').fill('Interaction test');
await page.locator('#contactForm form').evaluate((form) => form.requestSubmit());
await page.getByRole('button', { name: 'MESSAGE SENT!' }).waitFor();

await page.setViewportSize({ width: 390, height: 844 });
if (!(await page.locator('.mobile-bottom-nav').evaluate((element) => getComputedStyle(element).display === 'flex'))) {
  throw new Error('Mobile navigation is not visible at 390px');
}

console.log('Dropdown, form submission state, and mobile navigation checks passed');
await browser.close();
