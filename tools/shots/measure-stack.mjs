// Reports whether the project cards actually pin. For each scroll step it prints
// `viewportTop@scale` per card: a card that is pinned holds a steady top value
// while later cards move, which is the stacking behaviour we want.
import { launch } from './browser.mjs';

const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:5173', { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(2500);

// Card imagery is lazy loaded, so measure only once the section has been reached
// and the images have had a chance to settle the card height.
await page.evaluate(() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'instant' }));
await page.waitForTimeout(3000);

console.log(
  JSON.stringify(
    await page.evaluate(() => {
      const card = document.querySelector('#projects article');
      const wrap = card.parentElement;
      return {
        viewport: window.innerHeight,
        cardHeight: Math.round(card.getBoundingClientRect().height),
        wrapperHeight: Math.round(wrap.getBoundingClientRect().height),
        wrapperPosition: getComputedStyle(wrap).position,
      };
    }),
  ),
);

const projectsTop = await page.evaluate(
  () => document.querySelector('#projects').getBoundingClientRect().top + window.scrollY,
);

for (let step = 0; step <= 6; step += 1) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), projectsTop + step * 900);
  await page.waitForTimeout(700);
  const row = await page.evaluate(() =>
    [...document.querySelectorAll('#projects article')].map((card) => {
      const { top } = card.getBoundingClientRect();
      const matrix = getComputedStyle(card).transform.match(/matrix\((-?[\d.]+)/);
      return `${Math.round(top)}@${matrix ? Number(matrix[1]).toFixed(2) : '1'}`;
    }),
  );
  console.log(`+${step * 900}`.padEnd(7), row.join('  '));
}

await page.close();
await browser.close();
