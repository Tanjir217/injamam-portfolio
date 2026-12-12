import { chromium } from 'playwright';

const baseUrl = process.env.TEST_URL ?? 'http://127.0.0.1:4173/';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const pageErrors = [];
const resourceConsoleErrors = [];
const failedRequests = [];
page.on('console', (message) => { if (message.type() === 'error') resourceConsoleErrors.push(message.text()); });
page.on('pageerror', (error) => pageErrors.push(error.message));
page.on('requestfailed', (request) => failedRequests.push(`${request.method()} ${request.url()} — ${request.failure()?.errorText ?? 'failed'}`));

const started = Date.now();
await page.goto(baseUrl, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const navigation = await page.evaluate(() => {
  const entry = performance.getEntriesByType('navigation')[0];
  return {
    domContentLoaded: Math.round(entry.domContentLoadedEventEnd),
    loadEvent: Math.round(entry.loadEventEnd),
    documentHeight: document.documentElement.scrollHeight,
    hasRoot: Boolean(document.querySelector('#root')),
  };
});

if (!navigation.hasRoot) throw new Error('React root was not mounted');
if (pageErrors.length) throw new Error(`Page errors: ${pageErrors.join(' | ')}`);
console.log(`Production preview passed: navigation=${Date.now() - started}ms, DOMContentLoaded=${navigation.domContentLoaded}ms, load=${navigation.loadEvent}ms, documentHeight=${navigation.documentHeight}px`);
if (failedRequests.length) console.log(`Third-party request warnings (${failedRequests.length}):\n${failedRequests.join('\n')}`);
if (resourceConsoleErrors.length) console.log(`Resource console warnings (${resourceConsoleErrors.length}) were observed.`);
await browser.close();
