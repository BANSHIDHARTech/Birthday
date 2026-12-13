# Mahak's Birthday — The Cinematic Curtain Experience

An interactive, mobile-first theatrical birthday web experience built for **Mahak Gupta**. Features sculpted mocha-brown velvet curtains on a warm ivory and champagne stage, choreographed GSAP typography transformations, bespoke animated teddy bears, animated celebration stickers, and a gentle opt-in music box melody.

## Features

- **Theatrical Velvet Stage**: Warm ivory (`#F6F0E7`) and champagne (`#EFE3D3`) backdrop framed by permanent mocha-brown (`#79563F` / `#493326`) pleated curtains and top valance.
- **Coordinated GSAP Master Timeline (~21s)**:
  - **Scene 0 (0–1s)**: Closed curtains with a playful peeking teddy bear.
  - **Scene 1 (1–4s)**: Synchronized smooth curtain opening revealing the central stage.
  - **Scene 2 (4–7s)**: `"Happy Birthday"` / `"Mahak Gupta"` reveal flanked by animated teddy bears, hearts, flowers, and sparkles.
  - **Scene 3 (7–10s)**: Left-to-right animated strike-through followed by `"Pisachini"` with playful animated ghost sticker.
  - **Scene 4 (10–13s)**: Smooth transition to `"CA Mahak Gupta"`.
  - **Scene 5 (13–15s)**: Second animated strike-through crossing `"CA Mahak Gupta"`.
  - **Scene 6–7 (15–22s)**: Final celebratory `"CA"` / `"(Soon to be...)"` reveal with hugging teddy bears, birthday cake, sparkles, and champagne-gold confetti burst, settling into `"And the birthday magic has just begun..."`.
- **Opt-In Controls**: Gentle Web Audio API music-box toggle (never autoplays) and Replay button.
- **Accessible & Responsive**: Mobile portrait/landscape and desktop layouts, `prefers-reduced-motion` support, and automatic pause when the browser tab is hidden.

## Asset Manifest

| Asset Name | Source | Format | Usage | Licence | Local Path |
|---|---|---|---|---|---|
| Velvet Curtain Texture | Generated procedurally (`scripts/generate-curtain-texture.mjs`) | WebP | Tactile velvet grain overlay on curtains & valance | Original project asset (MIT/CC0) | `public/assets/curtains/curtain-texture.webp` |
| Teddy Bears Hugging | Custom 36-frame animated SVG-to-WebP (`scripts/generate-teddies.mjs`) | Animated WebP | Final celebratory reveal (left flank) | Original project asset (MIT/CC0) | `public/assets/teddy/teddy-hug.webp` |
| Teddy Bears Playing | Custom 36-frame animated SVG-to-WebP (`scripts/generate-teddies.mjs`) | Animated WebP | Birthday text sequence (left flank) | Original project asset (MIT/CC0) | `public/assets/teddy/teddy-play.webp` |
| Teddy Bear Holding Rose | Custom 36-frame animated SVG-to-WebP (`scripts/generate-teddies.mjs`) | Animated WebP | Birthday reveal & final scene (right flank) | Original project asset (MIT/CC0) | `public/assets/teddy/teddy-flower.webp` |
| Teddy Bear Waving | Custom 36-frame animated SVG-to-WebP (`scripts/generate-teddies.mjs`) | Animated WebP | Opening curtain peek (Scene 0) | Original project asset (MIT/CC0) | `public/assets/teddy/teddy-wave.webp` |
| Floating Hearts (`1f495`) | Google Fonts Noto Emoji Animation | Animated WebP | Upper corner floating accents | CC BY 4.0 (Google Noto Emoji Animation) | `public/assets/decorations/hearts.webp` |
| Sparkles (`2728`) | Google Fonts Noto Emoji Animation | Animated WebP | Side stage sparkle accents | CC BY 4.0 (Google Noto Emoji Animation) | `public/assets/decorations/sparkles.webp` |
| Flower Bouquet (`1f490`) | Google Fonts Noto Emoji Animation | Animated WebP | Lower stage floral accents | CC BY 4.0 (Google Noto Emoji Animation) | `public/assets/decorations/flowers.webp` |
| Hero Chocolate Cake | Custom 36-frame animated SVG-to-WebP (`scripts/generate-cake.mjs`) | Animated WebP | Left-side stage hero centerpiece | Original project asset (MIT/CC0) | `public/assets/decorations/cake-hero.webp` |
| Birthday Cake (`1f382`) | Google Fonts Noto Emoji Animation | Animated WebP | Additional decorative cake asset | CC BY 4.0 (Google Noto Emoji Animation) | `public/assets/decorations/birthday-cake.webp` |
| Confetti Ball (`1f38a`) | Google Fonts Noto Emoji Animation | Animated WebP | Final celebration burst accents | CC BY 4.0 (Google Noto Emoji Animation) | `public/assets/decorations/confetti.webp` |
| Playful Ghost (`1f47b`) | Google Fonts Noto Emoji Animation | Animated WebP | Scene 3 (`Pisachini`) accent | CC BY 4.0 (Google Noto Emoji Animation) | `public/assets/decorations/ghost.webp` |

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Netlify / GitHub Pages)

1. Run `npm run build` to generate the static `dist/` directory.
2. Deploy `dist/` directly via **Netlify Drop** (`app.netlify.com/drop`) or connect the repository to Netlify with:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Alternatively, push `dist/` to `gh-pages` for GitHub Pages hosting.
