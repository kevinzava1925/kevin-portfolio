import { mkdirSync } from 'fs';
import { resolve } from 'path';
import { launch } from './browser.mjs';

const OUT = resolve(process.cwd(), '../../public/projects');
mkdirSync(OUT, { recursive: true });

const BASE = 'http://localhost:4003';
const browser = await launch();

const shot = async (page, name) => {
  await page.waitForTimeout(1200);
  // The onboarding view keeps its layout box after login, pushing the active
  // view below the fold, so collapse every inactive view before shooting.
  await page.evaluate(() => {
    document.querySelectorAll('.view:not(.active)').forEach((v) => {
      v.style.display = 'none';
    });
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  await page.evaluate(() => {
    document.querySelectorAll('.view').forEach((v) => {
      v.style.removeProperty('display');
    });
  });
  console.log('OK   ', name);
};

const newPage = (width, height) =>
  browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });

// ---------- Customer app (mobile viewport) ----------
try {
  const page = await newPage(430, 932);
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await shot(page, 'foodies-onboarding');

  await page.evaluate(() => window.app.skipOnboard());
  await page.waitForTimeout(800);
  await shot(page, 'foodies-auth');

  await page.fill('#auth-email', 'customer@foodies.com');
  await page.fill('#auth-password', 'password123');
  await page.evaluate(() => {
    const form = document.querySelector('#auth-email').closest('form');
    if (form) form.requestSubmit();
  });
  await page.waitForTimeout(2500);
  await shot(page, 'foodies-home');

  for (const [view, name] of [
    ['menu', 'foodies-menu'],
    ['reservations', 'foodies-reservations'],
    ['mealplanner', 'foodies-mealplanner'],
    ['loyalty', 'foodies-loyalty'],
  ]) {
    await page.evaluate((v) => window.app.navigate(v), view);
    await shot(page, name);
  }
  await page.close();
} catch (err) {
  console.log('FAIL customer flow:', err.message.split('\n')[0]);
}

// ---------- Admin dashboard (desktop viewport) ----------
try {
  const page = await newPage(1440, 900);
  await page.goto(`${BASE}/admin.html`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.fill('#admin-email', 'manager@foodies.com');
  await page.fill('#admin-password', 'password123');
  await page.evaluate(() => {
    const form = document.querySelector('#admin-email').closest('form');
    if (form) form.requestSubmit();
  });
  await page.waitForTimeout(3000);
  await shot(page, 'foodies-admin-orders');

  for (const [label, name] of [
    ['Kitchen Display', 'foodies-admin-kitchen'],
    ['Seating Maps', 'foodies-admin-seating'],
    ['Menu Catalog', 'foodies-admin-menu'],
    ['Business Analytics', 'foodies-admin-analytics'],
    ['Reservations', 'foodies-admin-reservations'],
  ]) {
    try {
      await page.click(`text=${label}`, { timeout: 5000 });
      await page.waitForTimeout(1800);
      await shot(page, name);
    } catch (err) {
      console.log('FAIL', name, err.message.split('\n')[0]);
    }
  }
  await page.close();
} catch (err) {
  console.log('FAIL admin flow:', err.message.split('\n')[0]);
}

await browser.close();
