// Walks the page section by section at phone widths so layout problems are easy
// to spot. Pass a label/width/height triple to check a specific device.
import { mkdirSync } from 'fs';
import { resolve } from 'path';
import { launch } from './browser.mjs';

const OUT = resolve(process.cwd(), 'preview');
mkdirSync(OUT, { recursive: true });

const DEVICES = [
  { label: 'se', width: 375, height: 667 },
  { label: 'phone', width: 390, height: 844 },
  { label: 'max', width: 430, height: 932 },
];

const browser = await launch();

for (const device of DEVICES) {
  const page = await browser.newPage({
    viewport: { width: device.width, height: device.height },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  page.on('pageerror', (e) => console.log('[pageerror]', e.message.slice(0, 160)));
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);

  const shot = async (name) => {
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${OUT}/${device.label}-${name}.png` });
  };

  const toSection = async (selector, extra = 0) => {
    const top = await page.evaluate(
      (sel) => document.querySelector(sel).getBoundingClientRect().top + window.scrollY,
      selector,
    );
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), top + extra);
  };

  await shot('01-hero');

  await page.evaluate((h) => window.scrollTo({ top: h * 1.05, behavior: 'instant' }), device.height);
  await shot('02-marquee');

  await toSection('#about');
  await shot('03-about');

  await toSection('#services');
  await shot('04-services');
  await toSection('#services', device.height * 0.9);
  await shot('05-services-list');

  await toSection('#projects');
  await shot('06-projects');
  await toSection('#projects', device.height * 2);
  await shot('07-stack');
  await toSection('#projects', device.height * 5);
  await shot('08-stack-late');

  await toSection('#contact');
  await shot('09-contact');

  // Anything wider than the viewport means a horizontal overflow bug.
  const overflow = await page.evaluate(() => {
    const wide = [...document.querySelectorAll('body *')]
      .filter((n) => n.getBoundingClientRect().width > window.innerWidth + 1)
      .filter((n) => !n.closest('[data-marquee]'))
      .slice(0, 6)
      .map((n) => `${n.tagName.toLowerCase()}.${(n.className || '').toString().slice(0, 40)}`);
    return { scrollWidth: document.documentElement.scrollWidth, inner: window.innerWidth, wide };
  });
  console.log(device.label, JSON.stringify(overflow));
  await page.close();
}

await browser.close();
