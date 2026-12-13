import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { POLAROID_CARDS } from '../config/photos.js';

gsap.registerPlugin(Draggable);

const BUTTERFLY_PALETTES = [
  { wing: '#D5B58B', accent: '#79563F' },
  { wing: '#E8A8A5', accent: '#60432F' },
  { wing: '#EFE3D3', accent: '#A17B5C' },
  { wing: '#D5B58B', accent: '#493326' },
  { wing: '#E2B8A2', accent: '#79563F' },
  { wing: '#C99E76', accent: '#493326' },
];

function createButterflyMarkup(index, palette) {
  return `
    <div class="butterfly" id="butterfly-${index}" style="--flap-delay: ${(index * 0.17).toFixed(2)}s" aria-hidden="true">
      <svg viewBox="0 0 64 56" class="butterfly-svg">
        <g class="butterfly-wing butterfly-wing--left">
          <path d="M31 28 C18 8, 2 10, 6 25 C8 33, 21 33, 31 29 Z" fill="${palette.wing}" stroke="${palette.accent}" stroke-width="1.6"/>
          <path d="M31 30 C19 32, 10 43, 18 48 C25 51, 30 41, 31 31 Z" fill="${palette.wing}" stroke="${palette.accent}" stroke-width="1.6" opacity="0.9"/>
          <circle cx="17" cy="21" r="2.2" fill="#FFFDF9" opacity="0.7"/>
        </g>
        <g class="butterfly-wing butterfly-wing--right">
          <path d="M33 28 C46 8, 62 10, 58 25 C56 33, 43 33, 33 29 Z" fill="${palette.wing}" stroke="${palette.accent}" stroke-width="1.6"/>
          <path d="M33 30 C45 32, 54 43, 46 48 C39 51, 34 41, 33 31 Z" fill="${palette.wing}" stroke="${palette.accent}" stroke-width="1.6" opacity="0.9"/>
          <circle cx="47" cy="21" r="2.2" fill="#FFFDF9" opacity="0.7"/>
        </g>
        <ellipse cx="32" cy="30" rx="2.1" ry="11" fill="${palette.accent}"/>
        <path d="M31 20 Q27 13 24 13 M33 20 Q37 13 40 13" fill="none" stroke="${palette.accent}" stroke-width="1.3" stroke-linecap="round"/>
      </svg>
    </div>
  `;
}

export function createPolaroidScrapbookMarkup() {
  const cardsHtml = POLAROID_CARDS.map(
    (card) => `
      <figure
        class="polaroid-card"
        id="polaroid-${card.id}"
        style="left: ${card.x}%; top: ${card.y}%; --base-rot: ${card.rotate}deg;"
      >
        <span class="polaroid-pin" aria-hidden="true">♥</span>
        <div class="polaroid-frame">
          <img src="${card.src}" alt="${card.alt}" draggable="false" loading="lazy" decoding="async" />
        </div>
        <figcaption class="polaroid-caption">${card.quote}</figcaption>
      </figure>
    `
  ).join('');

  const butterfliesHtml = BUTTERFLY_PALETTES.map((p, i) =>
    createButterflyMarkup(i, p)
  ).join('');

  return `
    <section class="scrapbook-section" id="scrapbook-section" aria-label="Interactive Polaroid scrapbook">
      <div class="scrapbook-header">
        <span class="section-eyebrow">Chapter II • Moments &amp; Vibes</span>
        <h2 class="scrapbook-heading">Move the Memories Around</h2>
        <p class="scrapbook-hint">Drag any Polaroid card to rearrange ✨</p>
      </div>

      <div class="scrapbook-board" id="scrapbook-board">
        ${cardsHtml}
        <div class="butterflies-layer" aria-hidden="true">
          ${butterfliesHtml}
        </div>
      </div>
    </section>
  `;
}

export function initPolaroidScrapbook() {
  const board = document.getElementById('scrapbook-board');
  if (!board) return;

  // Make every Polaroid card smoothly draggable with mouse & touch
  const cardEls = board.querySelectorAll('.polaroid-card');
  const isMobile = window.innerWidth < 768;
  cardEls.forEach((el) => {
    const baseRot = el.style.getPropertyValue('--base-rot') || '0deg';
    if (isMobile) {
      // Keep right-column Polaroids comfortably inside narrow mobile boards
      const leftPct = parseFloat(el.style.left);
      if (leftPct > 60) {
        el.style.left = `${Math.min(leftPct, 60)}%`;
      }
    }
    gsap.set(el, { rotation: parseFloat(baseRot) });
  });

  Draggable.create(cardEls, {
    type: 'x,y',
    bounds: board,
    edgeResistance: 0.65,
    zIndexBoost: true,
    onPress() {
      gsap.to(this.target, { scale: 1.05, duration: 0.2, ease: 'power2.out' });
    },
    onRelease() {
      gsap.to(this.target, { scale: 1, duration: 0.25, ease: 'power2.out' });
    },
  });

  // Animate 6 butterflies along organic looping flight paths
  const butterflies = board.querySelectorAll('.butterfly');
  butterflies.forEach((bf, i) => {
    const startX = 10 + ((i * 17) % 80);
    const startY = 14 + ((i * 23) % 72);
    gsap.set(bf, {
      left: `${startX}%`,
      top: `${startY}%`,
      scale: 0.78 + (i % 3) * 0.14,
    });

    const driftX = (i % 2 === 0 ? 1 : -1) * (45 + (i % 3) * 25);
    const driftY = (i % 3 === 0 ? -1 : 1) * (28 + (i % 2) * 20);

    gsap.to(bf, {
      x: driftX,
      y: driftY,
      rotation: i % 2 === 0 ? 14 : -14,
      duration: 3.4 + (i % 3) * 0.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: i * 0.25,
    });
  });
}
