import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import WebP from 'node-webpmux';

const root = path.resolve(import.meta.dirname, '..');
const decoDir = path.join(root, 'public', 'assets', 'decorations');
await fs.mkdir(decoDir, { recursive: true });

const W = 440;
const H = 440;
const FRAMES = 36;
const DELAY_MS = 42;

function tau(frame) {
  return (frame / FRAMES) * Math.PI * 2;
}

function renderCakeFrame(frame) {
  const a = tau(frame);
  const cakeBob = Math.sin(a) * 5;
  const cakeTilt = -6 + Math.sin(a) * 2.2;
  const candleLBob = Math.sin(a + 0.8) * 6;
  const candleRBob = Math.cos(a + 0.4) * 6;
  const flameScale = 1 + Math.sin(a * 3) * 0.14;
  const flameTilt = Math.sin(a * 2) * 5;
  const starPulse1 = 0.88 + Math.sin(a * 2) * 0.18;
  const starPulse2 = 0.88 + Math.cos(a * 2) * 0.18;
  const ribbonSway = Math.sin(a) * 4;

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <defs>
        <linearGradient id="spongeBottom" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#E26D54"/>
          <stop offset="45%" stop-color="#F28567"/>
          <stop offset="100%" stop-color="#C9533D"/>
        </linearGradient>
        <linearGradient id="spongeTop" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#F29E68"/>
          <stop offset="45%" stop-color="#F8B986"/>
          <stop offset="100%" stop-color="#DF834E"/>
        </linearGradient>
        <linearGradient id="chocDrip" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#75412E"/>
          <stop offset="50%" stop-color="#5B3021"/>
          <stop offset="100%" stop-color="#412015"/>
        </linearGradient>
        <linearGradient id="creamTop" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#EFE3D3"/>
        </linearGradient>
        <linearGradient id="flameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="#F48E3C"/>
          <stop offset="60%" stop-color="#FBC353"/>
          <stop offset="100%" stop-color="#FFF3B8"/>
        </linearGradient>
      </defs>

      <!-- Soft ground shadow -->
      <ellipse cx="222" cy="382" rx="${118 - cakeBob * 0.8}" ry="18" fill="rgba(73, 51, 38, 0.13)"/>

      <!-- Floating Left Candle -->
      <g transform="translate(64, ${(198 + candleLBob).toFixed(1)}) rotate(-44)">
        <rect x="-11" y="0" width="22" height="66" rx="7" fill="#FFFDF9" stroke="#D9C5B2" stroke-width="1.5"/>
        <path d="M -10 12 L 10 6 M -10 24 L 10 18 M -10 36 L 10 30 M -10 48 L 10 42 M -10 60 L 10 54"
              stroke="#E77B63" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="0" y1="0" x2="0" y2="-7" stroke="#493326" stroke-width="2.5" stroke-linecap="round"/>
        <g transform="translate(0, -10) rotate(${flameTilt.toFixed(1)}) scale(${flameScale.toFixed(2)})">
          <path d="M 0 2 C -8 -4 -7 -18 0 -26 C 7 -18 8 -4 0 2 Z" fill="url(#flameGrad)"/>
          <ellipse cx="0" cy="-7" rx="3" ry="6" fill="#FFFDF9" opacity="0.7"/>
        </g>
      </g>

      <!-- Floating Right Candle -->
      <g transform="translate(332, ${(92 + candleRBob).toFixed(1)}) rotate(18)">
        <rect x="-11" y="0" width="22" height="66" rx="7" fill="#E86E56" stroke="#C4513B" stroke-width="1.5"/>
        <path d="M -10 12 L 10 8 M -10 24 L 10 20 M -10 36 L 10 32 M -10 48 L 10 44"
              stroke="#FFFDF9" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="0" y1="0" x2="0" y2="-7" stroke="#493326" stroke-width="2.5" stroke-linecap="round"/>
        <g transform="translate(0, -10) rotate(${(-flameTilt).toFixed(1)}) scale(${flameScale.toFixed(2)})">
          <path d="M 0 2 C -8 -4 -7 -18 0 -26 C 7 -18 8 -4 0 2 Z" fill="url(#flameGrad)"/>
          <ellipse cx="0" cy="-7" rx="3" ry="6" fill="#FFFDF9" opacity="0.7"/>
        </g>
      </g>

      <!-- Curly Party Ribbons -->
      <path d="M 118 ${168 + ribbonSway} Q 134 ${150 + ribbonSway} 142 ${168 + ribbonSway} T 166 ${166 + ribbonSway}"
            fill="none" stroke="#E87A5D" stroke-width="6" stroke-linecap="round"/>
      <path d="M 338 ${196 - ribbonSway} Q 358 ${180 - ribbonSway} 364 ${200 - ribbonSway} T 390 ${202 - ribbonSway}"
            fill="none" stroke="#EE9168" stroke-width="6" stroke-linecap="round"/>

      <!-- Floating Stars & Confetti Dots -->
      <g transform="translate(154, 108) scale(${starPulse1.toFixed(2)})">
        <path d="M 0 -16 L 4.5 -5 L 16 -5 L 7 2 L 10 13 L 0 7 L -10 13 L -7 2 L -16 -5 L -4.5 -5 Z"
              fill="#F3B85D" stroke="#D99B3E" stroke-width="1.5" stroke-linejoin="round"/>
      </g>
      <g transform="translate(292, 90) scale(${starPulse2.toFixed(2)})">
        <path d="M 0 -13 Q 3 -3 13 0 Q 3 3 0 13 Q -3 3 -13 0 Q -3 -3 0 -13 Z"
              fill="#E86E56" stroke="#C4513B" stroke-width="1.2" stroke-linejoin="round"/>
      </g>
      <g transform="translate(364, 142) scale(${starPulse1.toFixed(2)})">
        <path d="M 0 -12 L 3.5 -3.5 L 12 -3.5 L 5 1.5 L 7.5 10 L 0 5 L -7.5 10 L -5 1.5 L -12 -3.5 L -3.5 -3.5 Z"
              fill="#F3B85D" stroke="#D99B3E" stroke-width="1.2" stroke-linejoin="round"/>
      </g>
      <g transform="translate(56, 308) scale(${starPulse2.toFixed(2)})">
        <path d="M 0 -12 L 3.5 -3.5 L 12 -3.5 L 5 1.5 L 7.5 10 L 0 5 L -7.5 10 L -5 1.5 L -12 -3.5 L -3.5 -3.5 Z"
              fill="#F3B85D" stroke="#D99B3E" stroke-width="1.2" stroke-linejoin="round"/>
      </g>
      <g transform="translate(120, 318) scale(${starPulse1.toFixed(2)})">
        <path d="M 0 -10 Q 2.5 -2.5 10 0 Q 2.5 2.5 0 10 Q -2.5 2.5 -10 0 Q -2.5 -2.5 0 -10 Z"
              fill="#E86E56"/>
      </g>
      <!-- Tiny white/gold confetti specks -->
      <circle cx="110" cy="140" r="3" fill="#FFFDF9" opacity="0.9"/>
      <circle cx="195" cy="84" r="2.8" fill="#D5B58B" opacity="0.85"/>
      <circle cx="388" cy="245" r="3.2" fill="#FFFDF9" opacity="0.9"/>
      <circle cx="62" cy="215" r="2.8" fill="#D5B58B" opacity="0.85"/>
      <rect x="372" y="294" width="8" height="3.5" rx="1.5" transform="rotate(28 372 294)" fill="#FFFDF9"/>
      <rect x="84" y="256" width="8" height="3.5" rx="1.5" transform="rotate(-24 84 256)" fill="#D5B58B"/>

      <!-- MAIN 2-TIER CHOCOLATE CAKE -->
      <g transform="translate(232, ${(258 + cakeBob).toFixed(1)}) rotate(${cakeTilt.toFixed(2)})">
        <!-- Bottom Tier Body -->
        <path d="M -114 0 L -114 78 C -114 98 114 98 114 78 L 114 0 Z" fill="url(#spongeBottom)"/>
        <!-- Bottom Chocolate Base Ring -->
        <path d="M -114 66 C -114 86 114 86 114 66 L 114 78 C 114 98 -114 98 -114 78 Z" fill="#4E281B"/>
        <path d="M -114 58 C -114 78 114 78 114 58" fill="none" stroke="#683828" stroke-width="5"/>

        <!-- Bottom Tier Top Surface -->
        <ellipse cx="0" cy="0" rx="114" ry="26" fill="#7D4633"/>

        <!-- Bottom Tier Chocolate Drip -->
        <path d="M -114 0
                 C -114 26 114 26 114 0
                 L 114 24
                 Q 98 44 82 26
                 Q 66 56 48 32
                 Q 28 52 10 34
                 Q -10 56 -32 30
                 Q -54 52 -74 28
                 Q -94 46 -114 22 Z"
              fill="url(#chocDrip)"/>
        <!-- Gloss highlight on chocolate -->
        <path d="M -88 12 Q -30 22 45 14" fill="none" stroke="rgba(255,253,249,0.18)" stroke-width="4" stroke-linecap="round"/>

        <!-- Bottom Tier Sprinkles & Blueberries -->
        <rect x="-74" y="24" width="11" height="4" rx="2" transform="rotate(18 -74 24)" fill="#F3B85D"/>
        <rect x="-26" y="31" width="11" height="4" rx="2" transform="rotate(-14 -26 31)" fill="#FFFDF9"/>
        <rect x="26" y="28" width="11" height="4" rx="2" transform="rotate(24 26 28)" fill="#E87A5D"/>
        <rect x="74" y="20" width="11" height="4" rx="2" transform="rotate(-18 74 20)" fill="#F3B85D"/>
        <circle cx="-54" cy="14" r="4.5" fill="#464A6E"/>
        <circle cx="52" cy="12" r="4.5" fill="#464A6E"/>

        <!-- Top Tier Body -->
        <g transform="translate(0, -68)">
          <path d="M -76 0 L -76 54 C -76 70 76 70 76 54 L 76 0 Z" fill="url(#spongeTop)"/>
          <ellipse cx="0" cy="0" rx="76" ry="18" fill="#7D4633"/>
          <!-- Top Tier Chocolate Drip -->
          <path d="M -76 0
                   C -76 19 76 19 76 0
                   L 76 18
                   Q 58 36 42 20
                   Q 24 42 4 22
                   Q -18 40 -38 20
                   Q -58 36 -76 16 Z"
                fill="url(#chocDrip)"/>
          <path d="M -56 8 Q -15 16 32 10" fill="none" stroke="rgba(255,253,249,0.2)" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="-42" cy="7" r="3.8" fill="#464A6E"/>
          <circle cx="44" cy="6" r="3.8" fill="#464A6E"/>

          <!-- Whipped Cream Dollop on Top -->
          <path d="M -38 4
                   C -42 -12 -22 -24 -14 -34
                   C -6 -44 4 -52 2 -58
                   C 12 -46 22 -30 30 -18
                   C 40 -6 38 6 24 10
                   C 4 14 -24 14 -38 4 Z"
                fill="url(#creamTop)" stroke="#E5D5C3" stroke-width="1.5"/>
          <!-- Tiny stars on whipped cream -->
          <path d="M -12 -18 L -9 -14 L -4 -14 L -8 -11 L -7 -6 L -12 -9 L -17 -6 L -16 -11 L -20 -14 L -15 -14 Z" fill="#F3B85D"/>
          <path d="M 12 -12 L 15 -8 L 20 -8 L 16 -5 L 17 0 L 12 -3 L 7 0 L 8 -5 L 4 -8 L 9 -8 Z" fill="#E87A5D"/>
          <circle cx="2" cy="-34" r="3.5" fill="#464A6E"/>
        </g>
      </g>
    </svg>
  `;
}

async function buildCakeWebp() {
  const frames = [];
  for (let i = 0; i < FRAMES; i++) {
    const svg = renderCakeFrame(i);
    const frameBuf = await sharp(Buffer.from(svg))
      .webp({
        quality: 90,
        alphaQuality: 95,
        effort: 4,
      })
      .toBuffer();

    const frame = await WebP.Image.generateFrame({
      buffer: frameBuf,
      delay: DELAY_MS,
      blend: false,
      dispose: true,
    });
    frames.push(frame);
  }

  const outPath = path.join(decoDir, 'cake-hero.webp');
  await WebP.Image.save(outPath, {
    width: W,
    height: H,
    bgColor: [0, 0, 0, 0],
    loops: 0,
    frames,
  });

  const stat = await fs.stat(outPath);
  const meta = await sharp(outPath, { animated: true }).metadata();
  console.log(
    `Generated cake-hero.webp: ${(stat.size / 1024).toFixed(1)} KB, ${meta.width}x${meta.pageHeight || meta.height}, pages=${meta.pages}, hasAlpha=${meta.hasAlpha}`
  );
}

await buildCakeWebp();
