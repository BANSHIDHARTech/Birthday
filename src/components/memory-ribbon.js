import { RIBBON_PHOTOS } from '../config/photos.js';

// Smooth cursive loop-de-loop SVG path (normalized to 1000x520 coordinate space)
const CURVE_PATH =
  'M -60 430 C 180 410, 420 340, 520 210 C 600 105, 535 45, 455 75 C 370 108, 365 255, 485 335 C 625 428, 845 375, 1080 285';

export function createMemoryRibbonMarkup() {
  return `
    <section class="memory-ribbon-section" id="memory-ribbon-section" aria-label="Memory ribbon gallery">
      <div class="ribbon-copy">
        <span class="section-eyebrow">Chapter I • Golden Memories</span>
        <h2 class="ribbon-heading">
          Happy Birthday<br />
          <span class="ribbon-heading-accent">Mahak</span>
        </h2>
        <p class="ribbon-message">
          Wishing you a day filled with love, laughter, and all the happiness your heart can hold.
          May this year bring you endless joy, success, and unforgettable memories.
        </p>
      </div>

      <div class="ribbon-track-wrap" id="ribbon-track-wrap">
        <svg class="ribbon-guide-svg" viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">
          <path
            id="ribbon-curve-path"
            d="${CURVE_PATH}"
            fill="none"
            stroke="rgba(161, 123, 92, 0.22)"
            stroke-width="2"
            stroke-dasharray="6 8"
          />
        </svg>
        <div class="ribbon-cards-layer" id="ribbon-cards-layer"></div>
      </div>
    </section>
  `;
}

export function initMemoryRibbon() {
  const pathEl = document.getElementById('ribbon-curve-path');
  const layerEl = document.getElementById('ribbon-cards-layer');
  if (!pathEl || !layerEl) return null;

  const totalLength = pathEl.getTotalLength();
  const cardCount = 18;
  const cards = [];

  for (let i = 0; i < cardCount; i++) {
    const photo = RIBBON_PHOTOS[i % RIBBON_PHOTOS.length];
    const card = document.createElement('div');
    card.className = 'ribbon-photo-card';
    card.innerHTML = `<img src="${photo.src}" alt="${photo.alt}" loading="lazy" decoding="async" />`;
    layerEl.appendChild(card);
    cards.push({ el: card, offset: i / cardCount });
  }

  let progress = 0;
  let scrollBoost = 0;
  let lastScrollY = window.scrollY;
  let rafId = null;
  let isPaused = false;

  const onScroll = () => {
    const dy = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    scrollBoost += dy * 0.00022;
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  function render() {
    if (isPaused) {
      rafId = null;
      return;
    }

    // Continuous gentle glide + scroll-reactive momentum
    progress = (progress + 0.00055 + scrollBoost) % 1;
    if (progress < 0) progress += 1;
    scrollBoost *= 0.9;

    const wrapRect = layerEl.getBoundingClientRect();
    const scaleX = wrapRect.width / 1000;
    const scaleY = wrapRect.height / 520;

    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      const t = (c.offset + progress) % 1;
      const dist = t * totalLength;
      const pt = pathEl.getPointAtLength(dist);
      const ahead = pathEl.getPointAtLength(Math.min(totalLength, dist + 6));
      const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;

      // Smooth fade at the very left/right ends of the curve
      const edgeFade = Math.min(1, t * 10, (1 - t) * 10);

      c.el.style.opacity = edgeFade.toFixed(2);
      c.el.style.transform = `translate3d(${(pt.x * scaleX).toFixed(1)}px, ${(pt.y * scaleY).toFixed(1)}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(1)}deg)`;
    }

    rafId = requestAnimationFrame(render);
  }

  rafId = requestAnimationFrame(render);

  return {
    setPaused(paused) {
      isPaused = paused;
      if (!paused && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    },
    destroy() {
      isPaused = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    },
  };
}
