// Portrait frames for the tall column of each project card. Sections are aligned
// with scrollIntoView so nothing is caught half-way between two blocks.
import { mkdirSync } from 'fs';
import { resolve } from 'path';
import { launch } from './browser.mjs';

const OUT = resolve(process.cwd(), '../../public/projects');
mkdirSync(OUT, { recursive: true });

const TARGETS = [
  { slug: 'avantis', url: 'https://avantis-redesign-site.vercel.app/', section: '#lineup', name: 'mobile-lineup' },
  { slug: 'avantis', url: 'https://avantis-redesign-site.vercel.app/', section: '#ecosystem', name: 'mobile-ecosystem' },
  { slug: 'digitalbrand', url: 'https://dist-theta-khaki-15.vercel.app/', section: '#work', name: 'mobile-work' },
  { slug: 'digitalbrand', url: 'https://dist-theta-khaki-15.vercel.app/', section: '#services', name: 'mobile-services' },
];

const browser = await launch();

for (const target of TARGETS) {
  const page = await browser.newPage({
    viewport: { width: 430, height: 932 },
    deviceScaleFactor: 2,
  });
  try {
    await page.goto(target.url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(6000);

    // Step down first so scroll-triggered reveals have fired by the time we land.
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 500; y < height; y += 700) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
      await page.waitForTimeout(180);
    }

    await page.evaluate((selector) => {
      document.querySelector(selector)?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }, target.section);
    await page.waitForTimeout(3500);

    await page.screenshot({ path: `${OUT}/${target.slug}-${target.name}.png` });
    console.log('OK   ', `${target.slug}-${target.name}`);
  } catch (err) {
    console.log('FAIL ', `${target.slug}-${target.name}`, err.message.split('\n')[0]);
  }
  await page.close();
}

await browser.close();
