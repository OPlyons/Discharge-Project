import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const source = new URL('../site/leaflet/index.html', import.meta.url);
const output = fileURLToPath(new URL('../public/assets/About_your_peer_support_call.pdf', import.meta.url));
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
try {
  const page = await browser.newPage();
  await page.goto(source.href);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, image => image.decode()));
  });
  await page.pdf({ path: output, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
} finally {
  await browser.close();
}
