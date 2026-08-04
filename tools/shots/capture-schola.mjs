import { mkdirSync } from 'fs';
import { resolve } from 'path';
import { launch } from './browser.mjs';

const OUT = resolve(process.cwd(), '../../public/projects');
mkdirSync(OUT, { recursive: true });

const BASE = 'http://localhost:4002';
const browser = await launch();

const login = async (page, email) => {
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 120000 });
  // Typing (rather than setting values) so React's controlled inputs register
  // the change; a plain fill before hydration submits empty credentials.
  await page.waitForTimeout(2500);
  await page.locator('#email').pressSequentially(email, { delay: 15 });
  await page.locator('#password').pressSequentially('password123', { delay: 15 });
  await page.click('button[type=submit]');
  try {
    await page.waitForURL((url) => !url.pathname.startsWith('/login'), { timeout: 45000 });
  } catch {
    const err = await page.locator('p.text-red-700').first().textContent().catch(() => null);
    console.log('   login did not redirect for', email, err ? `- ${err}` : '');
  }
  await page.waitForTimeout(3000);
};

const shot = async (page, name, wait = 2500) => {
  await page.waitForTimeout(wait);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log('OK   ', name);
};

const visit = async (page, path, name) => {
  try {
    await page.goto(`${BASE}${path}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await shot(page, name);
  } catch (err) {
    console.log('FAIL', name, err.message.split('\n')[0]);
  }
};

// Public landing page
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await visit(page, '/', 'schola-landing');
  await visit(page, '/login', 'schola-login');
  await page.close();
} catch (err) {
  console.log('FAIL public:', err.message.split('\n')[0]);
}

// Platform operator console
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await login(page, 'admin@schola.app');
  await shot(page, 'schola-platform-dashboard');
  for (const [path, name] of [
    ['/platform/organizations', 'schola-platform-organizations'],
    ['/platform/subscriptions', 'schola-platform-subscriptions'],
    ['/platform/revenue', 'schola-platform-revenue'],
    ['/platform/analytics', 'schola-platform-analytics'],
    ['/platform/health', 'schola-platform-health'],
  ]) {
    await visit(page, path, name);
  }
  await page.close();
} catch (err) {
  console.log('FAIL platform:', err.message.split('\n')[0]);
}

// School administration portal
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await login(page, 'admin@demo-academy.edu');
  await shot(page, 'schola-school-dashboard');
  for (const [path, name] of [
    ['/school/students', 'schola-school-students'],
    ['/school/finance', 'schola-school-finance'],
    ['/school/timetable', 'schola-school-timetable'],
    ['/school/examinations', 'schola-school-exams'],
    ['/school/performance', 'schola-school-performance'],
    ['/school/attendance', 'schola-school-attendance'],
  ]) {
    await visit(page, path, name);
  }
  await page.close();
} catch (err) {
  console.log('FAIL school:', err.message.split('\n')[0]);
}

// Role portals on a phone viewport
for (const [email, path, name] of [
  ['teacher@demo-academy.edu', '/portal/teacher', 'schola-portal-teacher'],
  ['parent@demo-academy.edu', '/portal/parent', 'schola-portal-parent'],
  ['student@demo-academy.edu', '/portal/student', 'schola-portal-student'],
]) {
  try {
    const page = await browser.newPage({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 2 });
    await login(page, email);
    await visit(page, path, name);
    await page.close();
  } catch (err) {
    console.log('FAIL', name, err.message.split('\n')[0]);
  }
}

await browser.close();
