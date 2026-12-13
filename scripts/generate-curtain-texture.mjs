import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const curtainDir = path.join(root, 'public', 'assets', 'curtains');
await fs.mkdir(curtainDir, { recursive: true });

// Generate a seamless 256x256 fine velvet nap texture
const size = 256;
const buf = Buffer.alloc(size * size * 4);

// Deterministic pseudo-random PRNG for reproducible velvet grain
let seed = 133742;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

for (let y = 0; y < size; y++) {
  for (let x = 0; x < size; x++) {
    const idx = (y * size + x) * 4;
    // Vertical weave bias + soft velvet pile noise
    const verticalBias = Math.sin((x / size) * Math.PI * 32) * 8;
    const fineNoise = (rand() - 0.5) * 34;
    const val = Math.max(0, Math.min(255, Math.round(128 + verticalBias + fineNoise)));
    buf[idx] = val;
    buf[idx + 1] = Math.max(0, Math.min(255, Math.round(val * 0.86)));
    buf[idx + 2] = Math.max(0, Math.min(255, Math.round(val * 0.74)));
    buf[idx + 3] = 42; // subtle overlay alpha
  }
}

const outPath = path.join(curtainDir, 'curtain-texture.webp');
await sharp(buf, { raw: { width: size, height: size, channels: 4 } })
  .blur(0.45)
  .webp({ quality: 82 })
  .toFile(outPath);

const stat = await fs.stat(outPath);
console.log(`Generated curtain-texture.webp (${(stat.size / 1024).toFixed(1)} KB)`);
