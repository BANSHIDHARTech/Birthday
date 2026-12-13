import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getCriticalAssetUrls, getDeferredAssetUrls } from './config/assets.js';
import { createCurtainsMarkup } from './components/curtains.js';
import { createTeddiesMarkup } from './components/teddy-bears.js';
import { createControlsMarkup } from './components/controls.js';
import { createStageMarkup } from './components/stage.js';
import { initMemoryRibbon } from './components/memory-ribbon.js';
import { initPolaroidScrapbook } from './components/polaroid-scrapbook.js';
import { initZoomGallery } from './components/zoom-gallery.js';
import { initCursorReveal } from './components/cursor-reveal.js';
import { preloadAssets, preloadInBackground } from './utils/preload.js';
import { isReducedMotionPreferred, onVisibilityChange } from './utils/device.js';
import { MusicBoxPlayer } from './utils/audio.js';
import { ConfettiCanvas } from './animations/decorations.js';
import { createMasterTimeline } from './animations/timeline.js';

gsap.registerPlugin(ScrollTrigger);

async function bootstrap() {
  const root = document.getElementById('app');
  if (!root) return;

  // Render full theatrical stage + scrollable memory chapters
  const curtainsHtml = createCurtainsMarkup();
  const teddiesHtml = createTeddiesMarkup();
  const controlsHtml = createControlsMarkup();
  root.innerHTML = `
    <div class="initial-veil" id="initial-veil" aria-hidden="true"></div>
    ${createStageMarkup(teddiesHtml, curtainsHtml, controlsHtml)}
  `;

  // Preload critical curtain, cake & initial teddy assets before lifting initial veil
  await preloadAssets(getCriticalAssetUrls());
  preloadInBackground(getDeferredAssetUrls());

  const veil = document.getElementById('initial-veil');
  if (veil) {
    veil.classList.add('is-hidden');
    window.setTimeout(() => veil.remove(), 450);
  }

  const confetti = new ConfettiCanvas(document.getElementById('confetti-canvas'));
  const controller = createMasterTimeline(confetti);
  const musicPlayer = new MusicBoxPlayer();

  // Initialize Chapter I, II, III (Zoom-Out Gallery), & IV (Cursor Reveal)
  const memoryRibbon = initMemoryRibbon();
  initPolaroidScrapbook();
  initZoomGallery();
  initCursorReveal();

  // Subtle scroll-triggered entrance for the lower chapters
  gsap.from('.ribbon-copy', {
    opacity: 0,
    y: 32,
    duration: 0.9,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#memory-ribbon-section',
      start: 'top 76%',
      once: true,
    },
  });

  gsap.from('.scrapbook-header', {
    opacity: 0,
    y: 28,
    duration: 0.85,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#scrapbook-section',
      start: 'top 78%',
      once: true,
    },
  });

  const reducedMotion = isReducedMotionPreferred();
  if (reducedMotion) {
    confetti.setReducedMotion(true);
    controller.applyReducedMotionFinalState();
  } else {
    confetti.startLoop();
    controller.playFromStart();
  }

  // Controls: Replay, Scroll Cue, & Audio toggle
  const replayBtn = document.getElementById('btn-replay');
  const audioBtn = document.getElementById('btn-audio');
  const scrollCueBtn = document.getElementById('scroll-cue');

  scrollCueBtn?.addEventListener('click', () => {
    document.getElementById('memory-ribbon-section')?.scrollIntoView({
      behavior: 'smooth',
    });
  });

  replayBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    confetti.setReducedMotion(false);
    confetti.startLoop();
    controller.playFromStart();
  });

  audioBtn?.addEventListener('click', async () => {
    const playing = await musicPlayer.toggle();
    audioBtn.classList.toggle('is-playing', playing);
    audioBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    audioBtn.setAttribute(
      'aria-label',
      playing ? 'Mute background music' : 'Play gentle background music'
    );
  });

  // Pause non-essential background work when tab is hidden
  onVisibilityChange((hidden) => {
    confetti.setPaused(hidden);
    memoryRibbon?.setPaused(hidden);
    musicPlayer.handleVisibility(hidden);
    if (hidden) {
      controller.timeline.pause();
    } else if (!reducedMotion && controller.timeline.progress() < 1) {
      controller.timeline.resume();
    }
  });
}

bootstrap();
