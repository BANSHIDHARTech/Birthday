import gsap from 'gsap';
import { SETTINGS } from '../config/settings.js';
import { resetCurtains, addCurtainAnimations, getOpenCurtainScale } from './curtain.js';
import { resetTypography, addTypographyAnimations } from './typography.js';
import {
  resetDecorations,
  addDecorationAnimations,
  startAmbientFloat,
} from './decorations.js';

export function createMasterTimeline(confetti) {
  const masterTimeline = gsap.timeline({
    paused: true,
    defaults: { overwrite: 'auto' },
  });

  function build() {
    masterTimeline.clear();
    resetCurtains();
    resetTypography();
    resetDecorations(confetti);

    addCurtainAnimations(
      masterTimeline,
      SETTINGS.timings.curtainOpenStart,
      SETTINGS.timings.curtainOpenDuration
    );
    addTypographyAnimations(masterTimeline, SETTINGS.timings);
    addDecorationAnimations(masterTimeline, SETTINGS.timings, confetti);
  }

  function applyReducedMotionFinalState() {
    masterTimeline.pause(0);
    const openScale = getOpenCurtainScale();
    gsap.set('#curtain-left', { xPercent: 0, scaleX: openScale });
    gsap.set('#curtain-right', { xPercent: 0, scaleX: openScale });
    gsap.set('#stage-spotlight', { opacity: 1, scale: 1 });

    gsap.set(['#teddy-peek', '#teddy-actor-play', '#variant-mahak', '#variant-pisachini'], {
      autoAlpha: 0,
    });
    gsap.set(
      [
        '#persistent-happy-birthday',
        '#variant-ca-mahak',
        '#ca-subtitle',
        '#ca-tagline',
        '#hero-cake-slot',
        '#teddy-actor-hug',
        '#teddy-actor-flower',
        '#deco-hearts-tl',
        '#deco-hearts-tr',
        '#deco-sparkles-l',
        '#deco-sparkles-r',
        '#deco-flowers-bl',
        '#deco-flowers-br',
      ],
      { autoAlpha: 1, y: 0, scale: 1, rotation: 0 }
    );
    gsap.set('#btn-replay', { autoAlpha: 1, y: 0, pointerEvents: 'auto' });
    gsap.set('#scroll-cue', { autoAlpha: 1, y: 0, pointerEvents: 'auto' });
    document.documentElement.classList.add('is-scrollable');
    document.body.classList.add('is-scrollable');
    startAmbientFloat(true);
  }

  function playFromStart() {
    build();
    masterTimeline.play(0);
  }

  return {
    timeline: masterTimeline,
    build,
    playFromStart,
    applyReducedMotionFinalState,
  };
}
