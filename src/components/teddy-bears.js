import { ASSETS } from '../config/assets.js';

export function createTeddiesMarkup() {
  const { teddies } = ASSETS;

  return `
    <!-- Peeking bear during Scene 0 (behind curtain seam) -->
    <div class="teddy-peek" id="teddy-peek" aria-hidden="true">
      <img
        src="${teddies.wave.src}"
        alt="${teddies.wave.alt}"
        class="teddy-img"
        loading="eager"
        decoding="async"
        onerror="this.style.display='none'"
      />
    </div>

    <!-- Right flank teddy stage slot (playing bears -> hugging bears) -->
    <div class="teddy-flank teddy-flank--right" id="teddy-flank-right">
      <div class="teddy-actor" id="teddy-actor-play">
        <img
          src="${teddies.play.src}"
          alt="${teddies.play.alt}"
          class="teddy-img"
          loading="eager"
          decoding="async"
          onerror="this.style.display='none'"
        />
      </div>
      <div class="teddy-actor teddy-actor--hug" id="teddy-actor-hug">
        <img
          src="${teddies.hug.src}"
          alt="${teddies.hug.alt}"
          class="teddy-img"
          loading="eager"
          decoding="async"
          onerror="this.style.display='none'"
        />
      </div>
    </div>

    <!-- Supporting rose-holding teddy tucked on lower stage flank -->
    <div class="teddy-companion" id="teddy-actor-flower">
      <img
        src="${teddies.flower.src}"
        alt="${teddies.flower.alt}"
        class="teddy-img"
        loading="eager"
        decoding="async"
        onerror="this.style.display='none'"
      />
    </div>
  `;
}
