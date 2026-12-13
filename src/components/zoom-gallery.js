import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ZOOM_GALLERY_PHOTOS } from '../config/photos.js';

gsap.registerPlugin(ScrollTrigger);

function renderColumn(items, colClass, isMiddle = false) {
  const tiles = items
    .map((item, idx) => {
      const heroAttr = isMiddle && idx === 1 ? 'id="zoom-hero-tile"' : '';
      return `
        <div class="zoom-tile ${isMiddle && idx === 1 ? 'zoom-tile--hero' : ''}" ${heroAttr}>
          <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async" />
        </div>
      `;
    })
    .join('');

  return `<div class="zoom-col ${colClass}">${tiles}</div>`;
}

export function createZoomGalleryMarkup() {
  return `
    <section class="zoom-gallery-section" id="zoom-gallery-section" aria-label="Zoom-out memory gallery">
      <div class="zoom-sticky-stage" id="zoom-sticky-stage">
        <div class="zoom-grid" id="zoom-grid">
          ${renderColumn(ZOOM_GALLERY_PHOTOS.left, 'zoom-col--left')}
          ${renderColumn(ZOOM_GALLERY_PHOTOS.middle, 'zoom-col--middle', true)}
          ${renderColumn(ZOOM_GALLERY_PHOTOS.right, 'zoom-col--right')}
        </div>
        <div class="zoom-caption-badge" id="zoom-caption-badge">
          <span>Chapter III • Every Angle of You ✨</span>
        </div>
      </div>
    </section>
  `;
}

export function initZoomGallery() {
  const section = document.getElementById('zoom-gallery-section');
  const grid = document.getElementById('zoom-grid');
  const leftCol = section?.querySelector('.zoom-col--left');
  const rightCol = section?.querySelector('.zoom-col--right');
  const badge = document.getElementById('zoom-caption-badge');
  if (!section || !grid || !leftCol || !rightCol) return;

  // Start zoomed in so the center tile fills the viewport, then smoothly zoom out on scroll
  const initialScale = window.innerWidth < 768 ? 3.25 : 3.15;

  gsap.set(grid, { scale: initialScale, transformOrigin: '50% 50%' });
  gsap.set(leftCol, { yPercent: -10 });
  gsap.set(rightCol, { yPercent: 10 });
  if (badge) gsap.set(badge, { opacity: 0, y: 14 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=160%',
      pin: true,
      scrub: 1,
      anticipatePin: 1,
    },
  });

  tl.to(
    grid,
    {
      scale: 1,
      duration: 1,
      ease: 'power2.out',
    },
    0
  )
    .to(
      leftCol,
      {
        yPercent: 6,
        duration: 1,
        ease: 'none',
      },
      0
    )
    .to(
      rightCol,
      {
        yPercent: -6,
        duration: 1,
        ease: 'none',
      },
      0
    );

  if (badge) {
    tl.to(
      badge,
      {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: 'power2.out',
      },
      0.55
    );
  }
}
