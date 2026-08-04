import { launch } from './browser.mjs';

const browser = await launch();

for (const url of [
  'https://avantis-redesign-site.vercel.app/',
  'https://dist-theta-khaki-15.vercel.app/',
]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(6000);

  const info = await page.evaluate(() => ({
    height: document.body.scrollHeight,
    ids: [...document.querySelectorAll('[id]')].map((n) => ({
      id: n.id,
      top: Math.round(n.getBoundingClientRect().top + window.scrollY),
      tag: n.tagName.toLowerCase(),
    })),
    canvases: [...document.querySelectorAll('canvas')].length,
    videos: [...document.querySelectorAll('video')].map((v) => ({
      src: (v.currentSrc || v.src || '').slice(-60),
      ready: v.readyState,
    })),
  }));

  console.log('\n===', url);
  console.log('page height', info.height, '| canvases', info.canvases);
  console.log('videos', JSON.stringify(info.videos));
  console.log(info.ids.filter((i) => i.tag === 'section' || i.top > 0).slice(0, 25));
  await page.close();
}

await browser.close();
