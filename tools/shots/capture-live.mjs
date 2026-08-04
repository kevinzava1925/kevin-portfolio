// Captures the two deployed sites. Both reveal content on scroll, so the page is
// stepped down in chunks to trigger those observers before settling on the
// target offset. Offsets come from tools/shots/inspect-live.mjs.
import { mkdirSync } from 'fs';
import { resolve } from 'path';
import { launch } from './browser.mjs';

const OUT = resolve(process.cwd(), '../../public/projects');
mkdirSync(OUT, { recursive: true });

const SITES = [
  {
    slug: 'avantis',
    url: 'https://avantis-redesign-site.vercel.app/',
    shots: [
      { name: 'hero', top: 0, width: 1440, height: 900, settle: 9000 },
      { name: 'about', top: 957, width: 1440, height: 900 },
      { name: 'lineup', top: 2049, width: 1440, height: 900 },
      { name: 'craft', top: 2818, width: 1440, height: 900 },
      { name: 'ecosystem', top: 4495, width: 1440, height: 900 },
      { name: 'contact', top: 6073, width: 1440, height: 900 },
      { name: 'mobile', top: 0, width: 430, height: 932, settle: 9000 },
      { name: 'mobile-lineup', top: 2400, width: 430, height: 932 },
    ],
  },
  {
    slug: 'digitalbrand',
    url: 'https://dist-theta-khaki-15.vercel.app/',
    shots: [
      { name: 'hero', top: 0, width: 1440, height: 900, settle: 7000 },
      { name: 'about', top: 1247, width: 1440, height: 900 },
      { name: 'services', top: 2063, width: 1440, height: 900 },
      { name: 'work', top: 2948, width: 1440, height: 900 },
      { name: 'why', top: 5582, width: 1440, height: 900 },
      { name: 'journey', top: 6242, width: 1440, height: 900 },
      { name: 'contact', top: 7874, width: 1440, height: 900 },
      { name: 'mobile', top: 0, width: 430, height: 932, settle: 7000 },
      { name: 'mobile-work', top: 3200, width: 430, height: 932 },
    ],
  },
];

const browser = await launch();

for (const site of SITES) {
  for (const shot of site.shots) {
    const page = await browser.newPage({
      viewport: { width: shot.width, height: shot.height },
      deviceScaleFactor: 2,
    });
    try {
      await page.goto(site.url, { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(shot.settle ?? 5000);

      for (let y = 400; y < shot.top; y += 500) {
        await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
        await page.waitForTimeout(250);
      }
      if (shot.top > 0) {
        await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), shot.top);
        await page.waitForTimeout(3500);
      }

      await page.screenshot({ path: `${OUT}/${site.slug}-${shot.name}.png` });
      console.log('OK   ', `${site.slug}-${shot.name}`);
    } catch (err) {
      console.log('FAIL ', `${site.slug}-${shot.name}`, err.message.split('\n')[0]);
    }
    await page.close();
  }
}

await browser.close();
