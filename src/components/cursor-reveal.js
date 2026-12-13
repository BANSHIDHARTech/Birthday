export function createCursorRevealMarkup() {
  return `
    <section class="cursor-reveal-section" id="cursor-reveal-section" aria-label="Interactive birthday wish reveal">
      <div class="reveal-header">
        <span class="section-eyebrow">Chapter IV • Secret Note</span>
        <p class="reveal-hint" id="reveal-hint">Move your cursor or swipe across the card to uncover ✨</p>
      </div>

      <div class="reveal-card" id="reveal-card">
        <div class="reveal-underlay">
          <p class="reveal-eyebrow-wish">Wishing you the best day</p>
          <h2 class="reveal-title">Happy Birthday</h2>
          <p class="reveal-name">CA Mahak Gupta</p>
          <p class="reveal-body">
            To the most wonderful friend, may your year ahead shine as brightly as your smile
            and bring every dream you've worked so hard for.
          </p>
        </div>

        <canvas class="reveal-scratch-canvas" id="reveal-scratch-canvas"></canvas>

        <button type="button" class="reveal-reset-btn" id="reveal-all-btn">
          Uncover Note ✨
        </button>
      </div>

      <footer class="scrapbook-footer">
        <p>Made with warmth for Mahak Gupta 💛</p>
      </footer>
    </section>
  `;
}

export function initCursorReveal() {
  const card = document.getElementById('reveal-card');
  const canvas = document.getElementById('reveal-scratch-canvas');
  const uncoverBtn = document.getElementById('reveal-all-btn');
  if (!card || !canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let isCleared = false;
  let lastPt = null;

  function paintCover() {
    if (isCleared) return;
    const rect = card.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Rich mocha-champagne frosted foil cover
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, '#E8D5BE');
    grad.addColorStop(0.5, '#D5B58B');
    grad.addColorStop(1, '#C49F73');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle shimmer border & prompt text on the foil
    ctx.strokeStyle = 'rgba(255, 253, 249, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 12, rect.width - 24, rect.height - 24);

    ctx.fillStyle = 'rgba(73, 51, 38, 0.72)';
    const promptSize = rect.width < 460 ? 16 : 22;
    ctx.font = `italic 500 ${promptSize}px "Cormorant Garamond", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Hover or swipe to reveal your birthday note ✦', rect.width / 2, rect.height / 2);
  }

  function eraseAt(clientX, clientY) {
    if (isCleared) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const radius = window.innerWidth < 768 ? 34 : 44;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = radius * 2;

    if (lastPt) {
      ctx.beginPath();
      ctx.moveTo(lastPt.x, lastPt.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    lastPt = { x, y };
  }

  paintCover();
  window.addEventListener('resize', paintCover, { passive: true });

  // Brush works directly on cursor hover (mousemove) AND touch drag (pointermove)
  canvas.addEventListener('mousemove', (e) => eraseAt(e.clientX, e.clientY));
  canvas.addEventListener('mouseleave', () => {
    lastPt = null;
  });
  canvas.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches[0]) {
        eraseAt(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );
  canvas.addEventListener('touchend', () => {
    lastPt = null;
  });

  uncoverBtn?.addEventListener('click', () => {
    isCleared = true;
    canvas.style.transition = 'opacity 0.65s ease';
    canvas.style.opacity = '0';
    canvas.style.pointerEvents = 'none';
    uncoverBtn.style.opacity = '0';
    uncoverBtn.style.pointerEvents = 'none';
  });
}
