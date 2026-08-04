// The generated 3D art ships on a solid dark backdrop. Flood-filling from the
// border removes that backdrop while leaving dark pixels *inside* the object
// intact, which a plain luminance threshold would eat away.
import sharp from 'sharp';
import { resolve } from 'path';

const ART = resolve(process.cwd(), '../../public/art');
const FILES = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ['hero-centerpiece.png', 'deco-moon.png', 'deco-cubes.png', 'deco-torus.png', 'deco-cluster.png'];

// Pixels at or below this brightness are treated as backdrop. Very dark subjects
// need a lower threshold so the fill cannot leak in through their own shadows.
const DARK = Number(process.env.DARK ?? 42);
// Alpha ramps to fully opaque by this brightness, softening the cut edge.
const SOLID = Number(process.env.SOLID ?? 78);

for (const file of FILES) {
  const input = resolve(ART, file);
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const brightness = new Uint8Array(width * height);
  for (let i = 0; i < width * height; i += 1) {
    const o = i * channels;
    brightness[i] = Math.max(data[o], data[o + 1], data[o + 2]);
  }

  const isBackdrop = new Uint8Array(width * height);
  const queue = [];

  const push = (x, y) => {
    const i = y * width + x;
    if (isBackdrop[i] || brightness[i] > DARK) return;
    isBackdrop[i] = 1;
    queue.push(i);
  };

  for (let x = 0; x < width; x += 1) {
    push(x, 0);
    push(x, height - 1);
  }
  for (let y = 0; y < height; y += 1) {
    push(0, y);
    push(width - 1, y);
  }

  while (queue.length) {
    const i = queue.pop();
    const x = i % width;
    const y = (i - x) / width;
    if (x > 0) push(x - 1, y);
    if (x < width - 1) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y < height - 1) push(x, y + 1);
  }

  const touchesBackdrop = (x, y) =>
    (x > 0 && isBackdrop[y * width + x - 1]) ||
    (x < width - 1 && isBackdrop[y * width + x + 1]) ||
    (y > 0 && isBackdrop[(y - 1) * width + x]) ||
    (y < height - 1 && isBackdrop[(y + 1) * width + x]);

  for (let i = 0; i < width * height; i += 1) {
    const o = i * channels;
    if (isBackdrop[i]) {
      data[o + 3] = 0;
      continue;
    }
    const x = i % width;
    const y = (i - x) / width;
    // Feather only the rim, so the object's own dark surfaces stay solid.
    if (brightness[i] < SOLID && touchesBackdrop(x, y)) {
      data[o + 3] = Math.round(Math.max(0, (brightness[i] - DARK) / (SOLID - DARK)) * 255);
    }
  }

  await sharp(data, { raw: { width, height, channels } })
    .png()
    .toFile(resolve(ART, file.replace('.png', '-cut.png')));

  console.log('cut', file);
}
