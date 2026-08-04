import { chromium } from 'playwright';
import { existsSync, readdirSync } from 'fs';
import { join, resolve } from 'path';

// On this machine Node reports x64 under Rosetta, so Playwright looks for a
// mac-x64 build it never downloaded. Find whatever build is actually present
// and hand the path over explicitly; fall back to Playwright's own lookup.
function findExecutable() {
  const root = resolve(process.cwd(), 'browsers');
  if (!existsSync(root)) return undefined;

  for (const pkg of readdirSync(root)) {
    const dir = join(root, pkg);
    for (const platform of readdirSync(dir)) {
      for (const binary of [
        join(dir, platform, 'chrome-headless-shell'),
        join(dir, platform, 'Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'),
        join(dir, platform, 'chrome-mac', 'Chromium.app/Contents/MacOS/Chromium'),
      ]) {
        if (existsSync(binary)) return binary;
      }
    }
  }
  return undefined;
}

export function launch() {
  const executablePath = findExecutable();
  return chromium.launch(executablePath ? { executablePath } : {});
}
