import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'public', 'assets', 'photos');
await fs.mkdir(outDir, { recursive: true });

const CARDS = [
  { bg1: '#EFE3D3', bg2: '#D5B58B', accent: '#79563F', icon: '✦', label: '01' },
  { bg1: '#F6E8E2', bg2: '#E3B4A7', accent: '#60432F', icon: '♥', label: '02' },
  { bg1: '#F4EDE2', bg2: '#C8A986', accent: '#493326', icon: '✿', label: '03' },
  { bg1: '#EFE3D3', bg2: '#B89574', accent: '#493326', icon: '✧', label: '04' },
  { bg1: '#F7EFE6', bg2: '#DFC3A0', accent: '#79563F', icon: '♡', label: '05' },
  { bg1: '#F2E5DA', bg2: '#CFA685', accent: '#60432F', icon: '★', label: '06' },
  { bg1: '#EFE3D3', bg2: '#D5B58B', accent: '#493326', icon: '❀', label: '07' },
  { bg1: '#F5EAE0', bg2: '#C59B78', accent: '#60432F', icon: '✨', label: '08' },
];

for (let i = 0; i < CARDS.length; i++) {
  const c = CARDS[i];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 360 360">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c.bg1}"/>
          <stop offset="100%" stop-color="${c.bg2}"/>
        </linearGradient>
      </defs>
      <rect width="360" height="360" fill="url(#g)"/>
      <circle cx="290" cy="70" r="68" fill="rgba(255,253,249,0.28)"/>
      <circle cx="70" cy="290" r="82" fill="rgba(255,253,249,0.22)"/>
      <rect x="20" y="20" width="320" height="320" rx="14" fill="none" stroke="rgba(255,253,249,0.6)" stroke-width="2"/>
      <text x="180" y="178" text-anchor="middle" font-family="Georgia, serif" font-size="68" fill="${c.accent}" opacity="0.72">${c.icon}</text>
      <text x="180" y="232" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="22" fill="${c.accent}" opacity="0.78">Mahak • ${c.label}</text>
    </svg>
  `;
  await sharp(Buffer.from(svg))
    .webp({ quality: 88 })
    .toFile(path.join(outDir, `memory-${i + 1}.webp`));
}
console.log('Generated 8 memory placeholder WebPs');
