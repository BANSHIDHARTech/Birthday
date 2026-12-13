import gsap from 'gsap';
import { isCompactViewport } from '../utils/device.js';

export function getOpenCurtainScale() {
  // Compress each 52vw velvet panel toward its outer edge so rich mocha folds
  // stay permanently visible framing both sides (~12.5vw desktop, ~8vw mobile).
  return isCompactViewport() ? 0.16 : 0.24;
}

export function resetCurtains() {
  gsap.set('#curtain-left', { xPercent: 0, scaleX: 1, transformOrigin: 'left center' });
  gsap.set('#curtain-right', { xPercent: 0, scaleX: 1, transformOrigin: 'right center' });
  gsap.set('.curtain-pleat', { scaleX: 1, skewY: 0 });
  gsap.set('#stage-spotlight', { opacity: 0.25, scale: 0.92 });
  gsap.set('#curtain-valance', { yPercent: 0, opacity: 1 });
}

export function addCurtainAnimations(tl, startTime, duration) {
  const openScale = getOpenCurtainScale();

  tl.to(
    '#curtain-left',
    {
      scaleX: openScale,
      duration,
      ease: 'power2.inOut',
    },
    startTime
  )
    .to(
      '#curtain-right',
      {
        scaleX: openScale,
        duration,
        ease: 'power2.inOut',
      },
      startTime
    )
    .to(
      '#stage-spotlight',
      {
        opacity: 1,
        scale: 1,
        duration: duration * 0.9,
        ease: 'power1.out',
      },
      startTime + 0.35
    );
}
