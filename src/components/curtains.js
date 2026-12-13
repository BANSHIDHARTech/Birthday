import { SETTINGS } from '../config/settings.js';
import { ASSETS } from '../config/assets.js';

function createPleats(side) {
  const count = SETTINGS.curtain.pleatCount;
  const pleats = [];
  for (let i = 0; i < count; i++) {
    const shadeVariant = i % 3;
    pleats.push(
      `<div class="curtain-pleat curtain-pleat--${shadeVariant}" data-side="${side}" data-index="${i}"></div>`
    );
  }
  return pleats.join('');
}

function createValanceSwags() {
  const swags = [];
  for (let i = 0; i < 5; i++) {
    swags.push(`<div class="valance-swag valance-swag--${i}"></div>`);
  }
  return swags.join('');
}

export function createCurtainsMarkup() {
  const textureUrl = ASSETS.curtains.texture.src;

  return `
    <div class="curtains-layer" id="curtains-layer" aria-hidden="true">
      <div class="curtain-panel curtain-panel--left" id="curtain-left">
        <div class="curtain-pleats" id="curtain-pleats-left">
          ${createPleats('left')}
        </div>
        <div
          class="curtain-velvet-grain"
          style="background-image: url('${textureUrl}')"
        ></div>
        <div class="curtain-sheen"></div>
        <div class="curtain-gold-trim"></div>
        <div class="curtain-cast-shadow"></div>
      </div>

      <div class="curtain-panel curtain-panel--right" id="curtain-right">
        <div class="curtain-pleats" id="curtain-pleats-right">
          ${createPleats('right')}
        </div>
        <div
          class="curtain-velvet-grain"
          style="background-image: url('${textureUrl}')"
        ></div>
        <div class="curtain-sheen"></div>
        <div class="curtain-gold-trim"></div>
        <div class="curtain-cast-shadow"></div>
      </div>

      <div class="curtain-valance" id="curtain-valance">
        <div class="valance-drape">
          ${createValanceSwags()}
        </div>
        <div
          class="curtain-velvet-grain"
          style="background-image: url('${textureUrl}')"
        ></div>
        <div class="valance-gold-braid"></div>
      </div>
    </div>
  `;
}
