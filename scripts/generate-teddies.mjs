import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import WebP from 'node-webpmux';

const root = path.resolve(import.meta.dirname, '..');
const teddyDir = path.join(root, 'public', 'assets', 'teddy');
await fs.mkdir(teddyDir, { recursive: true });

const W = 320;
const H = 320;
const FRAMES = 36;
const DELAY_MS = 42; // ~24 fps, 1.51s seamless loop

const PALETTE = {
  outline: '#493326',
  mochaFur: '#A77B5B',
  mochaShadow: '#8B6246',
  mochaEarInner: '#6D4A34',
  mochaSnout: '#F5EAD9',
  creamFur: '#FFFBF4',
  creamShadow: '#EFE2D1',
  creamEarInner: '#E7B9AE',
  creamSnout: '#FFFFFF',
  blush: '#E99B98',
  eye: '#332016',
  heart: '#E8828A',
  heartSoft: '#F3ABB0',
  gold: '#D5B58B',
  rose: '#C96868',
  roseLight: '#E78B89',
  stem: '#6D8A5E',
  leaf: '#84A372',
  shadow: 'rgba(73, 51, 38, 0.12)',
};

function tau(frame, total = FRAMES) {
  return (frame / total) * Math.PI * 2;
}

function blinkFactor(frame, total = FRAMES) {
  // Natural double-blink around frame 14 and frame 30
  const dist1 = Math.abs(frame - 14);
  const dist2 = Math.abs(frame - 30);
  if (dist1 <= 1) return 0.12;
  if (dist1 === 2) return 0.55;
  if (dist2 <= 1) return 0.12;
  return 1;
}

function drawEyes(cx, cy, spread, blink = 1, happy = false) {
  if (happy) {
    return `
      <path d="M ${cx - spread - 7} ${cy + 2} Q ${cx - spread} ${cy - 7} ${cx - spread + 7} ${cy + 2}" fill="none" stroke="${PALETTE.outline}" stroke-width="4" stroke-linecap="round"/>
      <path d="M ${cx + spread - 7} ${cy + 2} Q ${cx + spread} ${cy - 7} ${cx + spread + 7} ${cy + 2}" fill="none" stroke="${PALETTE.outline}" stroke-width="4" stroke-linecap="round"/>
    `;
  }
  if (blink < 0.3) {
    return `
      <path d="M ${cx - spread - 6} ${cy} Q ${cx - spread} ${cy + 4} ${cx - spread + 6} ${cy}" fill="none" stroke="${PALETTE.outline}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M ${cx + spread - 6} ${cy} Q ${cx + spread} ${cy + 4} ${cx + spread + 6} ${cy}" fill="none" stroke="${PALETTE.outline}" stroke-width="3.6" stroke-linecap="round"/>
    `;
  }
  const ry = 6.5 * blink;
  return `
    <ellipse cx="${cx - spread}" cy="${cy}" rx="5.8" ry="${ry.toFixed(2)}" fill="${PALETTE.eye}"/>
    <ellipse cx="${cx + spread}" cy="${cy}" rx="5.8" ry="${ry.toFixed(2)}" fill="${PALETTE.eye}"/>
    <circle cx="${cx - spread - 1.8}" cy="${cy - 2.2 * blink}" r="2.1" fill="#FFFFFF"/>
    <circle cx="${cx + spread - 1.8}" cy="${cy - 2.2 * blink}" r="2.1" fill="#FFFFFF"/>
  `;
}

function drawHeart(x, y, scale, opacity = 1, color = PALETTE.heart) {
  return `
    <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(2)})" opacity="${opacity.toFixed(2)}">
      <path d="M 0 5 C -10 -4, -18 5, -9 14 L 0 22 L 9 14 C 18 5, 10 -4, 0 5 Z"
            fill="${color}" stroke="${PALETTE.outline}" stroke-width="2.2" stroke-linejoin="round"/>
      <ellipse cx="-5" cy="6" rx="2.5" ry="1.4" transform="rotate(-30 -5 6)" fill="#FFFDF9" opacity="0.55"/>
    </g>
  `;
}

function drawSparkle(x, y, scale, opacity = 1) {
  return `
    <g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(2)})" opacity="${opacity.toFixed(2)}">
      <path d="M 0 -10 Q 1.5 -1.5 10 0 Q 1.5 1.5 0 10 Q -1.5 1.5 -10 0 Q -1.5 -1.5 0 -10 Z"
            fill="${PALETTE.gold}" stroke="${PALETTE.outline}" stroke-width="1.2" stroke-linejoin="round"/>
    </g>
  `;
}

// 1. TEDDY HUG: Milk & Mocha style bears hugging tightly with pulsing hearts
function renderTeddyHug(frame) {
  const a = tau(frame);
  const squeeze = Math.sin(a * 2);
  const sway = Math.sin(a);
  const blink = blinkFactor(frame);

  // Cream bear leans in from left; Mocha bear hugs from right
  const leftX = 114 + squeeze * 3.5;
  const leftY = 178 + Math.abs(squeeze) * -3;
  const rightX = 204 - squeeze * 3.5;
  const rightY = 175 + Math.abs(squeeze) * -2.5;

  const h1Y = 78 - ((frame / FRAMES) * 38);
  const h1Op = Math.sin((frame / FRAMES) * Math.PI);
  const h2Phase = (frame + 18) % FRAMES;
  const h2Y = 92 - ((h2Phase / FRAMES) * 42);
  const h2Op = Math.sin((h2Phase / FRAMES) * Math.PI);

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <ellipse cx="160" cy="272" rx="${88 + squeeze * 3}" ry="14" fill="${PALETTE.shadow}"/>

      <!-- Floating Hearts -->
      ${drawHeart(154 + Math.sin(a) * 6, h1Y, 0.85 + squeeze * 0.08, h1Op, PALETTE.heart)}
      ${drawHeart(186 + Math.cos(a) * 5, h2Y, 0.68, h2Op, PALETTE.heartSoft)}
      ${drawSparkle(68, 118 + sway * 5, 0.75 + 0.15 * Math.sin(a * 2), 0.75)}
      ${drawSparkle(254, 126 - sway * 5, 0.7 + 0.15 * Math.cos(a * 2), 0.75)}

      <!-- Cream Bear (Left, happy hug) -->
      <g transform="translate(${leftX.toFixed(1)}, ${leftY.toFixed(1)}) rotate(${(6 + sway * 2.5).toFixed(2)})">
        <!-- Back leg -->
        <ellipse cx="-18" cy="76" rx="14" ry="11" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <ellipse cx="14" cy="78" rx="14" ry="11" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <!-- Body -->
        <ellipse cx="0" cy="36" rx="40" ry="44" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>
        <!-- Ears -->
        <circle cx="-36" cy="-46" r="15" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>
        <circle cx="-36" cy="-46" r="8" fill="${PALETTE.creamEarInner}"/>
        <circle cx="34" cy="-46" r="15" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>
        <circle cx="34" cy="-46" r="8" fill="${PALETTE.creamEarInner}"/>
        <!-- Head -->
        <ellipse cx="0" cy="-14" rx="50" ry="42" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>
        <!-- Blush -->
        <ellipse cx="-26" cy="-4" rx="9.5" ry="5.5" fill="${PALETTE.blush}" opacity="0.62"/>
        <ellipse cx="26" cy="-4" rx="9.5" ry="5.5" fill="${PALETTE.blush}" opacity="0.62"/>
        <!-- Happy Eyes & Mouth -->
        ${drawEyes(2, -13, 18, blink, true)}
        <ellipse cx="2" cy="-3" rx="6" ry="4" fill="${PALETTE.outline}"/>
        <path d="M -5 4 Q 2 13 9 4 Z" fill="${PALETTE.blush}" stroke="${PALETTE.outline}" stroke-width="2.6" stroke-linejoin="round"/>
      </g>

      <!-- Mocha Bear (Right, hugging back) -->
      <g transform="translate(${rightX.toFixed(1)}, ${rightY.toFixed(1)}) rotate(${(-5 - sway * 2.5).toFixed(2)})">
        <!-- Legs -->
        <ellipse cx="-14" cy="79" rx="14" ry="11" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <ellipse cx="20" cy="77" rx="14" ry="11" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <!-- Body -->
        <ellipse cx="2" cy="36" rx="42" ry="45" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>
        <ellipse cx="0" cy="40" rx="24" ry="26" fill="${PALETTE.mochaSnout}" opacity="0.65"/>
        <!-- Ears -->
        <circle cx="-34" cy="-47" r="15.5" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>
        <circle cx="-34" cy="-47" r="8" fill="${PALETTE.mochaEarInner}"/>
        <circle cx="38" cy="-47" r="15.5" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>
        <circle cx="38" cy="-47" r="8" fill="${PALETTE.mochaEarInner}"/>
        <!-- Head -->
        <ellipse cx="2" cy="-14" rx="51" ry="43" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>
        <!-- Snout -->
        <ellipse cx="-4" cy="-4" rx="14" ry="10.5" fill="${PALETTE.mochaSnout}"/>
        <!-- Blush -->
        <ellipse cx="-27" cy="-4" rx="9" ry="5.5" fill="${PALETTE.blush}" opacity="0.55"/>
        <ellipse cx="23" cy="-4" rx="9" ry="5.5" fill="${PALETTE.blush}" opacity="0.55"/>
        <!-- Eyes & Nose -->
        ${drawEyes(-3, -15, 18, blink, false)}
        <ellipse cx="-4" cy="-7" rx="4.8" ry="3.4" fill="${PALETTE.outline}"/>
        <path d="M -9 -1 Q -6 3 -4 0 Q -2 3 1 -1" fill="none" stroke="${PALETTE.outline}" stroke-width="2.8" stroke-linecap="round"/>
      </g>

      <!-- Wrapping Hug Arms in Foreground -->
      <g transform="translate(${(leftX + 30).toFixed(1)}, ${(leftY + 26).toFixed(1)}) rotate(${(-12 + squeeze * 4).toFixed(2)})">
        <rect x="-8" y="-10" width="38" height="20" rx="10" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
      </g>
      <g transform="translate(${(rightX - 58).toFixed(1)}, ${(rightY + 28).toFixed(1)}) rotate(${(12 - squeeze * 4).toFixed(2)})">
        <rect x="-8" y="-10" width="40" height="20" rx="10" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
      </g>
    </svg>
  `;
}

// 2. TEDDY PLAY: Two kawaii bears bouncing & celebrating together
function renderTeddyPlay(frame) {
  const a = tau(frame);
  const hopL = Math.abs(Math.sin(a)) * 18;
  const hopR = Math.abs(Math.cos(a)) * 18;
  const tiltL = Math.sin(a) * 8;
  const tiltR = -Math.sin(a) * 8;
  const blink = blinkFactor(frame);

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <ellipse cx="102" cy="274" rx="${40 - hopL * 0.4}" ry="9" fill="${PALETTE.shadow}"/>
      <ellipse cx="218" cy="274" rx="${40 - hopR * 0.4}" ry="9" fill="${PALETTE.shadow}"/>

      ${drawSparkle(160, 74 + Math.sin(a * 2) * 6, 0.9 + 0.2 * Math.sin(a * 2), 0.9)}
      ${drawHeart(160, 108 - Math.abs(Math.sin(a)) * 10, 0.72, 0.85, PALETTE.heart)}

      <!-- Mocha Bear (Left, bouncing) -->
      <g transform="translate(102, ${(190 - hopL).toFixed(1)}) rotate(${tiltL.toFixed(2)})">
        <ellipse cx="-16" cy="64" rx="12" ry="10" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="3.8"/>
        <ellipse cx="16" cy="64" rx="12" ry="10" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="3.8"/>
        <!-- Arms raised -->
        <rect x="-46" y="-4" width="24" height="16" rx="8" transform="rotate(-35 -34 4)" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="3.8"/>
        <rect x="22" y="-12" width="26" height="16" rx="8" transform="rotate(-40 34 -4)" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="3.8"/>
        <ellipse cx="0" cy="30" rx="34" ry="38" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <ellipse cx="0" cy="34" rx="20" ry="22" fill="${PALETTE.mochaSnout}" opacity="0.7"/>
        <circle cx="-30" cy="-42" r="13.5" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <circle cx="-30" cy="-42" r="7" fill="${PALETTE.mochaEarInner}"/>
        <circle cx="30" cy="-42" r="13.5" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <circle cx="30" cy="-42" r="7" fill="${PALETTE.mochaEarInner}"/>
        <ellipse cx="0" cy="-14" rx="44" ry="37" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <ellipse cx="0" cy="-4" rx="13" ry="9.5" fill="${PALETTE.mochaSnout}"/>
        <ellipse cx="-24" cy="-5" rx="8" ry="4.8" fill="${PALETTE.blush}" opacity="0.55"/>
        <ellipse cx="24" cy="-5" rx="8" ry="4.8" fill="${PALETTE.blush}" opacity="0.55"/>
        ${drawEyes(0, -15, 16, blink, true)}
        <ellipse cx="0" cy="-7" rx="4.2" ry="3" fill="${PALETTE.outline}"/>
        <path d="M -5 -1 Q 0 6 5 -1" fill="none" stroke="${PALETTE.outline}" stroke-width="2.8" stroke-linecap="round"/>
      </g>

      <!-- Cream Bear (Right, bouncing) -->
      <g transform="translate(218, ${(190 - hopR).toFixed(1)}) rotate(${tiltR.toFixed(2)})">
        <ellipse cx="-16" cy="64" rx="12" ry="10" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="3.8"/>
        <ellipse cx="16" cy="64" rx="12" ry="10" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="3.8"/>
        <!-- Arms raised to high-five -->
        <rect x="-48" y="-12" width="26" height="16" rx="8" transform="rotate(40 -34 -4)" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="3.8"/>
        <rect x="22" y="-4" width="24" height="16" rx="8" transform="rotate(35 34 4)" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="3.8"/>
        <ellipse cx="0" cy="30" rx="34" ry="38" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <circle cx="-30" cy="-42" r="13.5" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <circle cx="-30" cy="-42" r="7" fill="${PALETTE.creamEarInner}"/>
        <circle cx="30" cy="-42" r="13.5" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <circle cx="30" cy="-42" r="7" fill="${PALETTE.creamEarInner}"/>
        <ellipse cx="0" cy="-14" rx="44" ry="37" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <ellipse cx="-24" cy="-5" rx="8" ry="4.8" fill="${PALETTE.blush}" opacity="0.62"/>
        <ellipse cx="24" cy="-5" rx="8" ry="4.8" fill="${PALETTE.blush}" opacity="0.62"/>
        ${drawEyes(0, -15, 16, blink, false)}
        <ellipse cx="0" cy="-6" rx="4.2" ry="3" fill="${PALETTE.outline}"/>
        <path d="M -5 0 Q 0 8 5 0 Z" fill="${PALETTE.blush}" stroke="${PALETTE.outline}" stroke-width="2.4"/>
      </g>
    </svg>
  `;
}

// 3. TEDDY FLOWER: Cream bear gently swaying while holding a blooming rose
function renderTeddyFlower(frame) {
  const a = tau(frame);
  const sway = Math.sin(a) * 4;
  const bob = Math.sin(a * 2) * 3;
  const flowerNod = Math.cos(a) * 6;
  const blink = blinkFactor(frame);

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <ellipse cx="164" cy="276" rx="64" ry="12" fill="${PALETTE.shadow}"/>

      ${drawHeart(74, 154 + Math.sin(a) * 6, 0.65, 0.85, PALETTE.heartSoft)}
      ${drawHeart(250, 128 - Math.sin(a) * 6, 0.72, 0.85, PALETTE.heart)}
      ${drawSparkle(242, 74, 0.75 + 0.2 * Math.sin(a * 2), 0.8)}

      <g transform="translate(164, ${(182 + bob).toFixed(1)}) rotate(${sway.toFixed(2)})">
        <!-- Ears -->
        <circle cx="-44" cy="-58" r="18" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4.4"/>
        <circle cx="-44" cy="-58" r="10" fill="${PALETTE.creamEarInner}"/>
        <circle cx="44" cy="-58" r="18" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4.4"/>
        <circle cx="44" cy="-58" r="10" fill="${PALETTE.creamEarInner}"/>

        <!-- Sitting Legs -->
        <ellipse cx="-28" cy="68" rx="18" ry="15" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>
        <ellipse cx="-28" cy="70" rx="10" ry="8" fill="${PALETTE.mochaEarInner}" opacity="0.6"/>
        <ellipse cx="28" cy="68" rx="18" ry="15" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>
        <ellipse cx="28" cy="70" rx="10" ry="8" fill="${PALETTE.mochaEarInner}" opacity="0.6"/>

        <!-- Body -->
        <ellipse cx="0" cy="38" rx="44" ry="44" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4.4"/>

        <!-- Head -->
        <ellipse cx="0" cy="-18" rx="56" ry="47" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4.4"/>
        <ellipse cx="0" cy="-5" rx="15" ry="11" fill="${PALETTE.creamSnout}"/>
        <ellipse cx="-30" cy="-7" rx="10.5" ry="6" fill="${PALETTE.blush}" opacity="0.62"/>
        <ellipse cx="30" cy="-7" rx="10.5" ry="6" fill="${PALETTE.blush}" opacity="0.62"/>

        ${drawEyes(0, -18, 20, blink, false)}
        <ellipse cx="0" cy="-9" rx="5.2" ry="3.6" fill="${PALETTE.outline}"/>
        <path d="M -7 -2 Q -3.5 3 0 -1 Q 3.5 3 7 -2" fill="none" stroke="${PALETTE.outline}" stroke-width="3" stroke-linecap="round"/>

        <!-- Rose held across chest -->
        <g transform="translate(-44, 18) rotate(${(-24 + flowerNod).toFixed(2)})">
          <line x1="-22" y1="-48" x2="36" y2="54" stroke="${PALETTE.stem}" stroke-width="5.5" stroke-linecap="round"/>
          <ellipse cx="-6" cy="-10" rx="12" ry="6" transform="rotate(-35 -6 -10)" fill="${PALETTE.leaf}" stroke="${PALETTE.outline}" stroke-width="2.5"/>
          <ellipse cx="14" cy="14" rx="12" ry="6" transform="rotate(35 14 14)" fill="${PALETTE.leaf}" stroke="${PALETTE.outline}" stroke-width="2.5"/>
          <!-- Rose bloom -->
          <g transform="translate(-26, -54)">
            <circle cx="0" cy="0" r="20" fill="${PALETTE.rose}" stroke="${PALETTE.outline}" stroke-width="3.5"/>
            <path d="M -10 -4 Q 0 -15 10 -4 Q 12 8 0 11 Q -12 8 -10 -4 Z" fill="${PALETTE.roseLight}" stroke="${PALETTE.outline}" stroke-width="2.2"/>
            <path d="M -4 -2 Q 0 -7 4 -2 Q 3 4 0 4 Q -3 4 -4 -2 Z" fill="${PALETTE.rose}" stroke="${PALETTE.outline}" stroke-width="1.8"/>
          </g>
        </g>

        <!-- Cozy Paws holding stem -->
        <ellipse cx="-24" cy="24" rx="15" ry="12" transform="rotate(20 -24 24)" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
        <ellipse cx="18" cy="30" rx="15" ry="12" transform="rotate(-20 18 30)" fill="${PALETTE.creamFur}" stroke="${PALETTE.outline}" stroke-width="4"/>
      </g>
    </svg>
  `;
}

// 4. TEDDY WAVE: Cute Mocha bear waving cheerfully
function renderTeddyWave(frame) {
  const a = tau(frame);
  const bob = Math.sin(a * 2) * 4;
  const waveAngle = -28 + Math.sin(a * 2) * 24;
  const tilt = Math.sin(a) * 4.5;
  const blink = blinkFactor(frame);

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <ellipse cx="164" cy="276" rx="56" ry="11" fill="${PALETTE.shadow}"/>

      ${drawHeart(74, 88 - Math.sin(a) * 8, 0.78, 0.85, PALETTE.heart)}
      ${drawSparkle(248, 96 + Math.cos(a * 2) * 6, 0.8 + 0.15 * Math.sin(a * 2), 0.85)}

      <g transform="translate(168, ${(184 + bob).toFixed(1)}) rotate(${tilt.toFixed(2)})">
        <!-- Feet -->
        <ellipse cx="-22" cy="74" rx="15" ry="12" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>
        <ellipse cx="22" cy="74" rx="15" ry="12" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>

        <!-- Waving Left Arm -->
        <g transform="translate(-40, 14) rotate(${waveAngle.toFixed(2)})">
          <rect x="-34" y="-11" width="38" height="22" rx="11" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>
        </g>

        <!-- Right Hip Arm -->
        <ellipse cx="42" cy="34" rx="13" ry="18" transform="rotate(-15 42 34)" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4.2"/>

        <!-- Body -->
        <ellipse cx="0" cy="38" rx="44" ry="44" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4.4"/>
        <ellipse cx="0" cy="42" rx="25" ry="26" fill="${PALETTE.mochaSnout}" opacity="0.65"/>

        <!-- Ears -->
        <circle cx="-42" cy="-56" r="17.5" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4.4"/>
        <circle cx="-42" cy="-56" r="9.5" fill="${PALETTE.mochaEarInner}"/>
        <circle cx="42" cy="-56" r="17.5" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4.4"/>
        <circle cx="42" cy="-56" r="9.5" fill="${PALETTE.mochaEarInner}"/>

        <!-- Head -->
        <ellipse cx="0" cy="-18" rx="56" ry="47" fill="${PALETTE.mochaFur}" stroke="${PALETTE.outline}" stroke-width="4.4"/>
        <ellipse cx="0" cy="-6" rx="15" ry="11" fill="${PALETTE.mochaSnout}"/>
        <ellipse cx="-30" cy="-6" rx="10" ry="6" fill="${PALETTE.blush}" opacity="0.58"/>
        <ellipse cx="30" cy="-6" rx="10" ry="6" fill="${PALETTE.blush}" opacity="0.58"/>

        ${drawEyes(0, -18, 20, blink, false)}
        <ellipse cx="0" cy="-9" rx="5" ry="3.6" fill="${PALETTE.outline}"/>
        <path d="M -7 -2 Q -3.5 3 0 -1 Q 3.5 3 7 -2" fill="none" stroke="${PALETTE.outline}" stroke-width="3" stroke-linecap="round"/>
      </g>
    </svg>
  `;
}

async function buildAnimatedWebp(filename, renderFn) {
  const frames = [];
  for (let i = 0; i < FRAMES; i++) {
    const svg = renderFn(i);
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

  const outPath = path.join(teddyDir, filename);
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
    `Generated ${filename}: ${(stat.size / 1024).toFixed(1)} KB, ${meta.width}x${meta.pageHeight || meta.height}, pages=${meta.pages}, hasAlpha=${meta.hasAlpha}`
  );
}

await buildAnimatedWebp('teddy-hug.webp', renderTeddyHug);
await buildAnimatedWebp('teddy-play.webp', renderTeddyPlay);
await buildAnimatedWebp('teddy-flower.webp', renderTeddyFlower);
await buildAnimatedWebp('teddy-wave.webp', renderTeddyWave);
