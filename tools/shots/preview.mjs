import { mkdirSync } from 'fs';
import { resolve } from 'path';
import { launch } from './browser.mjs';

const OUT = resolve(process.cwd(), 'preview');
mkdirSync(OUT, { recursive: true });

const browser = await launch();

const scrollTo = async (page, y) => {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
  await page.waitForTimeout(1400);
};

const sectionTop = (page, selector) =>
  page.evaluate((sel) => {
    const node = document.querySelector(sel);
    return node ? node.getBoundingClientRect().top + window.scrollY : 0;
  }, selector);

const run = async (label, width, height) => {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('pageerror', (e) => console.log('[pageerror]', e.message.slice(0, 200)));
  await page.goto('http://localhost:5180', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${OUT}/${label}-01-hero.png` });

  await scrollTo(page, height * 1.1);
  await page.screenshot({ path: `${OUT}/${label}-02-marquee.png` });

  const about = await sectionTop(page, '#about');
  await scrollTo(page, about + 40);
  await page.screenshot({ path: `${OUT}/${label}-03-about.png` });

  const services = await sectionTop(page, '#services');
  await scrollTo(page, services);
  await page.screenshot({ path: `${OUT}/${label}-04-services.png` });
  await scrollTo(page, services + height * 0.9);
  await page.screenshot({ path: `${OUT}/${label}-05-services-list.png` });

  const projects = await sectionTop(page, '#projects');
  await scrollTo(page, projects);
  await page.screenshot({ path: `${OUT}/${label}-06-projects.png` });
  await scrollTo(page, projects + height * 0.75);
  await page.screenshot({ path: `${OUT}/${label}-07-card-one.png` });
  await scrollTo(page, projects + height * 2.4);
  await page.screenshot({ path: `${OUT}/${label}-08-card-stack.png` });
  await scrollTo(page, projects + height * 4.2);
  await page.screenshot({ path: `${OUT}/${label}-09-card-last.png` });

  await page.close();
  console.log('OK', label);
};

await run('desktop', 1440, 900);
await run('mobile', 390, 844);

await browser.close();
