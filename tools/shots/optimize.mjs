// Screenshots come out of the capture scripts as retina PNGs, which are far
// heavier than a landing page should ship. Resize to the largest size the layout
// can actually use and re-encode as WebP.
import sharp from 'sharp';
import { readdirSync, statSync, unlinkSync } from 'fs';
import { join, resolve } from 'path';

const TARGETS = [
  { dir: resolve(process.cwd(), '../../public/projects'), maxWidth: 1400 },
  { dir: resolve(process.cwd(), '../../public/art'), maxWidth: 900 },
];

let before = 0;
let after = 0;

for (const { dir, maxWidth } of TARGETS) {
  for (const file of readdirSync(dir).filter((name) => name.endsWith('.png'))) {
    const input = join(dir, file);
    const output = input.replace(/\.png$/, '.webp');
    before += statSync(input).size;

    await sharp(input)
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(output);

    after += statSync(output).size;
    unlinkSync(input);
    console.log('→', file.replace('.png', '.webp'));
  }
}

const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;
console.log(`\n${mb(before)} → ${mb(after)}`);
