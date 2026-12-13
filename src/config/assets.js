export const ASSETS = {
  curtains: {
    texture: {
      id: 'curtain-texture',
      src: '/assets/curtains/curtain-texture.webp',
      alt: 'Mocha velvet fabric texture',
      critical: true,
    },
  },
  teddies: {
    wave: {
      id: 'teddy-wave',
      src: '/assets/teddy/teddy-wave.webp',
      alt: 'Cute animated mocha teddy bear waving warmly',
      critical: true,
    },
    play: {
      id: 'teddy-play',
      src: '/assets/teddy/teddy-play.webp',
      alt: 'Two cute animated teddy bears playing happily together',
      critical: true,
    },
    flower: {
      id: 'teddy-flower',
      src: '/assets/teddy/teddy-flower.webp',
      alt: 'Cute animated cream teddy bear holding a rose',
      critical: true,
    },
    hug: {
      id: 'teddy-hug',
      src: '/assets/teddy/teddy-hug.webp',
      alt: 'Two cute animated teddy bears hugging affectionately',
      critical: false,
    },
  },
  decorations: {
    cakeHero: {
      id: 'cake-hero',
      src: '/assets/decorations/cake-hero.webp',
      alt: 'Animated two-tier chocolate birthday cake with floating candles and stars',
      critical: true,
    },
    hearts: {
      id: 'hearts',
      src: '/assets/decorations/hearts.webp',
      alt: 'Animated floating hearts',
      critical: true,
    },
    sparkles: {
      id: 'sparkles',
      src: '/assets/decorations/sparkles.webp',
      alt: 'Animated golden sparkles',
      critical: true,
    },
    flowers: {
      id: 'flowers',
      src: '/assets/decorations/flowers.webp',
      alt: 'Animated bouquet of flowers',
      critical: false,
    },
    ghost: {
      id: 'ghost',
      src: '/assets/decorations/ghost.webp',
      alt: 'Playful animated ghost sticker',
      critical: false,
    },
    confetti: {
      id: 'confetti',
      src: '/assets/decorations/confetti.webp',
      alt: 'Animated celebratory confetti popper',
      critical: false,
    },
  },
};

export function getCriticalAssetUrls() {
  const urls = [];
  for (const group of Object.values(ASSETS)) {
    for (const item of Object.values(group)) {
      if (item.critical) urls.push(item.src);
    }
  }
  return urls;
}

export function getDeferredAssetUrls() {
  const urls = [];
  for (const group of Object.values(ASSETS)) {
    for (const item of Object.values(group)) {
      if (!item.critical) urls.push(item.src);
    }
  }
  return urls;
}
