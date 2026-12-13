import gsap from 'gsap';

export function resetTypography() {
  gsap.set('#persistent-happy-birthday', { autoAlpha: 0, y: 22 });
  gsap.set(['#variant-mahak', '#variant-pisachini', '#variant-ca-mahak'], {
    autoAlpha: 0,
    y: 18,
    scale: 1,
    rotation: 0,
  });
  gsap.set(['#strike-mahak', '#strike-pisachini'], {
    scaleX: 0,
    transformOrigin: 'left center',
  });
  gsap.set('#pisachini-ghost', { autoAlpha: 0, scale: 0.5, y: 8, rotation: -12 });
  gsap.set('#ca-subtitle', { autoAlpha: 0, y: 14 });
  gsap.set('#ca-tagline', { autoAlpha: 0, y: 10 });

  document.getElementById('variant-mahak')?.setAttribute('aria-hidden', 'false');
  document.getElementById('variant-pisachini')?.setAttribute('aria-hidden', 'true');
  document.getElementById('variant-ca-mahak')?.setAttribute('aria-hidden', 'true');
  document.getElementById('ca-subtitle')?.setAttribute('aria-hidden', 'true');
  document.getElementById('ca-tagline')?.setAttribute('aria-hidden', 'true');
}

function setActiveLine2(activeId) {
  ['variant-mahak', 'variant-pisachini', 'variant-ca-mahak'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('aria-hidden', id === activeId ? 'false' : 'true');
  });
}

export function addTypographyAnimations(tl, timings) {
  const {
    birthdayRevealStart,
    firstStrikeStart,
    pisachiniStart,
    secondStrikeStart,
    finalRevealStart,
    finalHoldStart,
  } = timings;

  // SCENE 2 — Reveal persistent "Happy Birthday" + Line 2 "Mahak Gupta"
  tl.call(() => setActiveLine2('variant-mahak'), null, birthdayRevealStart)
    .to(
      '#persistent-happy-birthday',
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
      },
      birthdayRevealStart
    )
    .to(
      '#variant-mahak',
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
      },
      birthdayRevealStart + 0.22
    );

  // SCENE 3 — Strike-through ONLY on "Mahak Gupta", then swap to "Pisachini"
  tl.to(
    '#strike-mahak',
    {
      scaleX: 1,
      duration: 0.68,
      ease: 'power2.inOut',
    },
    firstStrikeStart
  )
    .to(
      '#variant-mahak',
      {
        autoAlpha: 0,
        y: -14,
        duration: 0.42,
        ease: 'power2.in',
      },
      firstStrikeStart + 0.88
    )
    .call(() => setActiveLine2('variant-pisachini'), null, pisachiniStart)
    .fromTo(
      '#variant-pisachini',
      { autoAlpha: 0, scale: 0.72, y: 12, rotation: -3.5 },
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        rotation: 0,
        duration: 0.65,
        ease: 'back.out(1.85)',
      },
      pisachiniStart
    )
    .to(
      '#pisachini-ghost',
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        rotation: 6,
        duration: 0.55,
        ease: 'back.out(2)',
      },
      pisachiniStart + 0.14
    );

  // SCENE 4 — Strike-through ONLY on "Pisachini", then exit
  tl.to(
    '#strike-pisachini',
    {
      scaleX: 1,
      duration: 0.68,
      ease: 'power2.inOut',
    },
    secondStrikeStart
  ).to(
    '#variant-pisachini',
    {
      autoAlpha: 0,
      y: -14,
      duration: 0.42,
      ease: 'power2.in',
    },
    secondStrikeStart + 0.88
  );

  // SCENE 5/6 — Final reveal: "CA Mahak Gupta" + "(Soon to be...)"
  tl.call(() => {
    setActiveLine2('variant-ca-mahak');
    document.getElementById('ca-subtitle')?.setAttribute('aria-hidden', 'false');
  }, null, finalRevealStart)
    .fromTo(
      '#variant-ca-mahak',
      { autoAlpha: 0, y: 20, scale: 0.88 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: 'power3.out',
      },
      finalRevealStart
    )
    .to(
      '#ca-subtitle',
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        ease: 'power2.out',
      },
      finalRevealStart + 0.48
    );

  // SCENE 7 — Final Hold Tagline
  tl.call(
    () => document.getElementById('ca-tagline')?.setAttribute('aria-hidden', 'false'),
    null,
    finalHoldStart
  ).to(
    '#ca-tagline',
    {
      autoAlpha: 1,
      y: 0,
      duration: 1.0,
      ease: 'power2.out',
    },
    finalHoldStart + 0.25
  );
}
