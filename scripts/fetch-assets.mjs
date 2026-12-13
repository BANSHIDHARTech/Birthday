import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const decoDir = path.join(root, 'public', 'assets', 'decorations');

const notoAssets = [
  { name: 'birthday-cake.webp', codepoint: '1f382', desc: 'Birthday Cake (Noto Emoji Animation)' },
  { name: 'sparkles.webp', codepoint: '2728', desc: 'Sparkles (Noto Emoji Animation)' },
  { name: 'hearts.webp', codepoint: '1f495', desc: 'Two Hearts (Noto Emoji Animation)' },
  { name: 'flowers.webp', codepoint: '1f490', desc: 'Bouquet (Noto Emoji Animation)' },
  { name: 'confetti.webp', codepoint: '1f38a', desc: 'Confetti Ball (Noto Emoji Animation)' },
  { name: 'ghost.webp', codepoint: '1f47b', desc: 'Playful Ghost (Noto Emoji Animation)' },
];

await fs.mkdir(decoDir, { recursive: true });

for (const item of notoAssets) {
  const url = `https://fonts.gstatic.com/s/e/notoemoji/latest/${item.codepoint}/512.webp`;
  const outPath = path.join(decoDir, item.name);
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  // Verify with sharp that it is a valid multi-frame animated WebP
  const meta = await sharp(buf, { animated: true }).metadata();
  await fs.writeFile(outPath, buf);
  console.log(
    `Saved ${item.name} (${(buf.length / 1024).toFixed(1)} KB, ${meta.width}x${meta.pageHeight || meta.height}, pages=${meta.pages})`
  );
}
