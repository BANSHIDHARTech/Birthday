import { SETTINGS } from '../config/settings.js';
import { ASSETS } from '../config/assets.js';
import { createMemoryRibbonMarkup } from './memory-ribbon.js';
import { createPolaroidScrapbookMarkup } from './polaroid-scrapbook.js';
import { createZoomGalleryMarkup } from './zoom-gallery.js';
import { createCursorRevealMarkup } from './cursor-reveal.js';

function decoImage(asset, extraClass = '') {
  return `<img
    src="${asset.src}"
    alt="${asset.alt}"
    class="deco-sticker ${extraClass}"
    loading="eager"
    decoding="async"
    onerror="this.style.display='none'"
  />`;
}

export function createStageMarkup(teddiesMarkup, curtainsMarkup, controlsMarkup) {
  const { copy } = SETTINGS;
  const { decorations } = ASSETS;

  return `
    <main class="theatre-stage" id="theatre-stage">
      <!-- Layer 1: Warm Ivory & Champagne Theatre Backdrop -->
      <div class="stage-backdrop" aria-hidden="true">
        <div class="stage-wall-glow"></div>
        <div class="stage-inner-drape stage-inner-drape--left"></div>
        <div class="stage-inner-drape stage-inner-drape--right"></div>
        <div class="stage-floor"></div>
      </div>

      <!-- Layer 2: Warm Centre Spotlight -->
      <div class="stage-spotlight" id="stage-spotlight" aria-hidden="true"></div>

      <!-- Layer 4a: Confetti & Dust Motes Canvas -->
      <canvas id="confetti-canvas" class="confetti-canvas" aria-hidden="true"></canvas>

      <!-- Layer 4b: Corner & Perimeter Animated Stickers -->
      <div class="decorations-layer" id="decorations-layer" aria-hidden="true">
        <div class="deco-slot deco-slot--hearts-tl" id="deco-hearts-tl">
          ${decoImage(decorations.hearts, 'deco-sticker--hearts')}
        </div>
        <div class="deco-slot deco-slot--hearts-tr" id="deco-hearts-tr">
          ${decoImage(decorations.hearts, 'deco-sticker--hearts')}
        </div>
        <div class="deco-slot deco-slot--sparkles-l" id="deco-sparkles-l">
          ${decoImage(decorations.sparkles, 'deco-sticker--sparkles')}
        </div>
        <div class="deco-slot deco-slot--sparkles-r" id="deco-sparkles-r">
          ${decoImage(decorations.sparkles, 'deco-sticker--sparkles')}
        </div>
        <div class="deco-slot deco-slot--flowers-bl" id="deco-flowers-bl">
          ${decoImage(decorations.flowers, 'deco-sticker--flowers')}
        </div>
        <div class="deco-slot deco-slot--flowers-br" id="deco-flowers-br">
          ${decoImage(decorations.flowers, 'deco-sticker--flowers')}
        </div>
        <div class="deco-slot deco-slot--confetti-l" id="deco-confetti-l">
          ${decoImage(decorations.confetti, 'deco-sticker--confetti')}
        </div>
        <div class="deco-slot deco-slot--confetti-r" id="deco-confetti-r">
          ${decoImage(decorations.confetti, 'deco-sticker--confetti')}
        </div>
      </div>

      <!-- Layer 5: Proscenium Composition (Big Left Cake | Typography | Right Teddy Bears) -->
      <section class="stage-proscenium" aria-label="Birthday stage presentation">
        <!-- Big Hero Cake on the LEFT side right when curtains open -->
        <div class="hero-cake-slot" id="hero-cake-slot">
          <img
            src="${decorations.cakeHero.src}"
            alt="${decorations.cakeHero.alt}"
            class="hero-cake-img"
            loading="eager"
            decoding="async"
            onerror="this.style.display='none'"
          />
        </div>

        <!-- Layer 6: Typography Stage (Persistent Line 1 + Transforming Line 2 + Line 3) -->
        <div class="typography-stage" id="typography-stage">
          <div class="birthday-lockup" id="birthday-lockup">
            <!-- Persistent Line 1: Happy Birthday (never struck through) -->
            <h1 class="heading-serif heading-persistent" id="persistent-happy-birthday">
              ${copy.persistentHeading}
            </h1>

            <!-- Transforming Line 2 Slot -->
            <div class="line2-stage" id="line2-stage">
              <!-- State 1: Mahak Gupta (only this line gets struck through) -->
              <div class="line2-variant" id="variant-mahak">
                <span class="line-wrap">
                  <span class="line-text heading-serif heading-name">${copy.nameInitial}</span>
                  <span class="strike-line" id="strike-mahak" aria-hidden="true"></span>
                </span>
              </div>

              <!-- State 2: Pisachini (only this line gets struck through) -->
              <div class="line2-variant" id="variant-pisachini" aria-hidden="true">
                <div class="pisachini-lockup">
                  <span class="line-wrap">
                    <span class="line-text heading-serif heading-pisachini">${copy.namePisachini}</span>
                    <span class="strike-line" id="strike-pisachini" aria-hidden="true"></span>
                  </span>
                  <span class="pisachini-ghost" id="pisachini-ghost">
                    <img
                      src="${decorations.ghost.src}"
                      alt="${decorations.ghost.alt}"
                      class="ghost-sticker"
                      onerror="this.replaceWith(document.createTextNode('👻'))"
                    />
                  </span>
                </div>
              </div>

              <!-- State 3: CA Mahak Gupta (final reveal, never struck through) -->
              <div class="line2-variant" id="variant-ca-mahak" aria-hidden="true">
                <span class="heading-serif heading-ca-final">${copy.nameFinal}</span>
              </div>
            </div>

            <!-- Line 3: (Soon to be...) -->
            <div class="ca-subtitle" id="ca-subtitle" aria-hidden="true">
              ${copy.finalSubtitle}
            </div>

            <!-- Final Hold Tagline -->
            <p class="ca-tagline" id="ca-tagline" aria-hidden="true">
              ${copy.finalTagline}
            </p>
          </div>
        </div>

        ${teddiesMarkup}
      </section>

      <!-- Layer 3: Theatrical Velvet Curtains (permanently frame stage) -->
      ${curtainsMarkup}

      <!-- Layer 7: Minimal UI Controls -->
      ${controlsMarkup}

      <!-- Scroll Cue (appears at Final Hold when scrolling unlocks) -->
      <button type="button" class="scroll-cue" id="scroll-cue" aria-label="Scroll down to memory gallery">
        <span>Scroll down for more</span>
        <span class="scroll-cue-arrow" aria-hidden="true">↓</span>
      </button>
    </main>

    ${createMemoryRibbonMarkup()}
    ${createPolaroidScrapbookMarkup()}
    ${createZoomGalleryMarkup()}
    ${createCursorRevealMarkup()}
  `;
}
