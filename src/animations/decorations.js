import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SETTINGS } from '../config/settings.js';

const CONFETTI_COLORS = [
  SETTINGS.palette.gold,
  SETTINGS.palette.champagne,
  SETTINGS.palette.taupe,
  SETTINGS.palette.mocha,
  SETTINGS.palette.decorativeWhite,
  '#E8A8A5', // subtle warm blush accent
];

export class ConfettiCanvas {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.particles = [];
    this.motes = [];
    this.rafId = null;
    this.isPaused = false;
    this.reducedMotion = false;
    this.resizeHandler = () => this.resize();

    if (this.canvas && this.ctx) {
      this.resize();
      this.initAmbientMotes();
      window.addEventListener('resize', this.resizeHandler, { passive: true });
    }
  }

  resize() {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.width = width;
    this.height = height;
    this.canvas.width = Math.floor(width * dpr);
    this.canvas.height = Math.floor(height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  initAmbientMotes() {
    this.motes = [];
    const count = this.width < 768 ? 14 : 24;
    for (let i = 0; i < count; i++) {
      this.motes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: 1.2 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.15 - Math.random() * 0.22,
        alpha: 0.16 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  burst(count = 68) {
    if (!this.ctx || this.reducedMotion) return;
    const originX = this.width * 0.5;
    const originY = this.height * 0.42;

    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.35;
      const speed = 3.2 + Math.random() * 6.5;
      this.particles.push({
        x: originX + (Math.random() - 0.5) * (this.width * 0.22),
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        w: 6 + Math.random() * 6,
        h: 3.5 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        alpha: 0.95,
        gravity: 0.085 + Math.random() * 0.04,
        drag: 0.985,
        isCircle: i % 5 === 0,
      });
    }

    this.startLoop();
  }

  startLoop() {
    if (this.rafId || this.isPaused || this.reducedMotion || !this.ctx) return;
    const tick = () => {
      if (this.isPaused) {
        this.rafId = null;
        return;
      }
      this.drawFrame();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stopLoop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  clearConfetti() {
    this.particles = [];
    if (this.ctx) {
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
  }

  setPaused(paused) {
    this.isPaused = paused;
    if (paused) {
      this.stopLoop();
    } else if (!this.reducedMotion) {
      this.startLoop();
    }
  }

  setReducedMotion(reduced) {
    this.reducedMotion = reduced;
    if (reduced) {
      this.stopLoop();
      this.clearConfetti();
    } else {
      this.startLoop();
    }
  }

  drawFrame() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Subtle warm golden theatre motes
    for (let i = 0; i < this.motes.length; i++) {
      const m = this.motes[i];
      m.x += m.vx;
      m.y += m.vy;
      m.phase += 0.02;
      if (m.y < -10) m.y = this.height + 10;
      if (m.x < -10) m.x = this.width + 10;
      if (m.x > this.width + 10) m.x = -10;

      ctx.save();
      ctx.globalAlpha = m.alpha * (0.65 + 0.35 * Math.sin(m.phase));
      ctx.fillStyle = SETTINGS.palette.gold;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Celebratory paper confetti particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      if (p.y > this.height * 0.72) {
        p.alpha -= 0.015;
      }

      if (p.alpha <= 0 || p.y > this.height + 30) {
        this.particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.isCircle) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w * 0.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }
  }
}

let ambientFloatTweens = [];

export function stopAmbientFloat() {
  ambientFloatTweens.forEach((tw) => tw.kill());
  ambientFloatTweens = [];
}

export function startAmbientFloat(calm = false) {
  stopAmbientFloat();
  const distance = calm ? 4 : 7;
  const duration = calm ? 3.8 : 2.8;

  ambientFloatTweens.push(
    gsap.to('#deco-hearts-tl, #deco-hearts-tr', {
      y: -distance,
      duration,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.6,
    }),
    gsap.to('#deco-flowers-bl, #deco-flowers-br', {
      y: distance * 0.7,
      rotation: calm ? 2 : 4,
      duration: duration + 0.6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.5,
    }),
    gsap.to('#deco-sparkles-l, #deco-sparkles-r', {
      scale: calm ? 1.03 : 1.08,
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.4,
    })
  );
}

export function resetDecorations(confetti) {
  stopAmbientFloat();
  confetti?.clearConfetti();

  gsap.set('#teddy-peek', { autoAlpha: 0, xPercent: 35, rotation: 8 });
  gsap.set('#hero-cake-slot', { autoAlpha: 0, scale: 0.82, y: 24 });
  gsap.set(['#teddy-actor-play', '#teddy-actor-flower'], {
    autoAlpha: 0,
    y: 20,
    scale: 0.88,
  });
  gsap.set('#teddy-actor-hug', { autoAlpha: 0, scale: 0.86, y: 12 });

  gsap.set(
    [
      '#deco-hearts-tl',
      '#deco-hearts-tr',
      '#deco-sparkles-l',
      '#deco-sparkles-r',
      '#deco-flowers-bl',
      '#deco-flowers-br',
      '#deco-confetti-l',
      '#deco-confetti-r',
    ],
    { autoAlpha: 0, scale: 0.75, y: 12, rotation: 0 }
  );

  gsap.set('#btn-replay', { autoAlpha: 0, y: 10, pointerEvents: 'none' });
  gsap.set('#scroll-cue', { autoAlpha: 0, y: 10, pointerEvents: 'none' });
  document.documentElement.classList.remove('is-scrollable');
  document.body.classList.remove('is-scrollable');
}

export function addDecorationAnimations(tl, timings, confetti) {
  const {
    curtainOpenStart,
    birthdayRevealStart,
    finalRevealStart,
    finalHoldStart,
  } = timings;

  // SCENE 0 (0.15s): Tiny teddy bear peeks playfully from curtain edge
  tl.to(
    '#teddy-peek',
    {
      autoAlpha: 1,
      xPercent: 0,
      rotation: -4,
      duration: 0.45,
      ease: 'back.out(1.6)',
    },
    0.15
  ).to(
    '#teddy-peek',
    {
      autoAlpha: 0,
      xPercent: 45,
      duration: 0.45,
      ease: 'power2.in',
    },
    curtainOpenStart + 0.15
  );

  // SCENE 2 (4.0s): Big hero cake enters on the LEFT side + flanking teddies & stickers
  tl.to(
    '#hero-cake-slot',
    {
      autoAlpha: 1,
      scale: 1,
      y: 0,
      duration: 0.95,
      ease: 'back.out(1.3)',
    },
    birthdayRevealStart - 0.1
  )
    .to(
      '#teddy-actor-play',
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.85,
        ease: 'back.out(1.35)',
      },
      birthdayRevealStart + 0.15
    )
    .to(
      '#teddy-actor-flower',
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.85,
        ease: 'back.out(1.35)',
      },
      birthdayRevealStart + 0.3
    )
    .to(
      ['#deco-hearts-tl', '#deco-hearts-tr'],
      {
        autoAlpha: 0.9,
        scale: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.18,
        ease: 'power2.out',
      },
      birthdayRevealStart + 0.45
    )
    .to(
      ['#deco-sparkles-l', '#deco-sparkles-r'],
      {
        autoAlpha: 0.85,
        scale: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: 'power2.out',
      },
      birthdayRevealStart + 0.55
    )
    .to(
      ['#deco-flowers-bl', '#deco-flowers-br'],
      {
        autoAlpha: 0.9,
        scale: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.18,
        ease: 'power2.out',
      },
      birthdayRevealStart + 0.65
    )
    .call(() => startAmbientFloat(false), null, birthdayRevealStart + 1.1);

  // SCENE 6 (15.0s): Final celebratory reveal — Hugging bears, Birthday Cake, Confetti Burst
  tl.to(
    '#teddy-actor-play',
    {
      autoAlpha: 0,
      scale: 0.88,
      duration: 0.45,
      ease: 'power2.in',
    },
    finalRevealStart - 0.1
  )
    .to(
      '#teddy-actor-hug',
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.85,
        ease: 'back.out(1.45)',
      },
      finalRevealStart + 0.25
    )
    .to(
      ['#deco-confetti-l', '#deco-confetti-r'],
      {
        autoAlpha: 0.95,
        scale: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'back.out(1.5)',
      },
      finalRevealStart + 0.25
    )
    .to(
      ['#deco-confetti-l', '#deco-confetti-r'],
      {
        autoAlpha: 0,
        scale: 0.85,
        duration: 0.8,
        ease: 'power1.inOut',
      },
      finalRevealStart + 2.85
    )
    .call(() => confetti?.burst(96), null, finalRevealStart + 0.3);

  // SCENE 7 (17.5s): Calm gentle float, unlock scroll, & show Replay + Scroll Cue
  tl.call(
    () => {
      startAmbientFloat(true);
      document.documentElement.classList.add('is-scrollable');
      document.body.classList.add('is-scrollable');
      ScrollTrigger.refresh();
    },
    null,
    finalHoldStart
  )
    .to(
      '#btn-replay',
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.75,
        ease: 'power2.out',
        onStart() {
          const el = document.getElementById('btn-replay');
          if (el) el.style.pointerEvents = 'auto';
        },
      },
      finalHoldStart + 0.6
    )
    .to(
      '#scroll-cue',
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        onStart() {
          const el = document.getElementById('scroll-cue');
          if (el) el.style.pointerEvents = 'auto';
        },
      },
      finalHoldStart + 0.85
    );
}
