// Central photo manifest for the Curved Memory Ribbon, Draggable Polaroid Scrapbook,
// and Scroll Zoom-Out 3-Column Gallery.

export const RIBBON_PHOTOS = [
  { src: '/assets/photos/mahak-1.jpg', alt: 'Mahak memory 1' },
  { src: '/assets/photos/mahak-2.jpg', alt: 'Mahak memory 2' },
  { src: '/assets/photos/mahak-3.jpg', alt: 'Mahak memory 3' },
  { src: '/assets/photos/mahak-4.jpg', alt: 'Mahak memory 4' },
  { src: '/assets/photos/mahak-5.jpg', alt: 'Mahak memory 5' },
  { src: '/assets/photos/mahak-6.jpg', alt: 'Mahak memory 6' },
  { src: '/assets/photos/mahak-7.jpg', alt: 'Mahak memory 7' },
];

export const POLAROID_CARDS = [
  {
    id: 'p1',
    src: '/assets/photos/mahak-1.jpg',
    alt: 'Cutie',
    quote: 'Cutie ✨',
    x: 8,
    y: 12,
    rotate: -7,
  },
  {
    id: 'p2',
    src: '/assets/photos/mahak-2.jpg',
    alt: 'Baddie',
    quote: 'Baddie 😎',
    x: 42,
    y: 8,
    rotate: 4,
  },
  {
    id: 'p3',
    src: '/assets/photos/mahak-3.jpg',
    alt: 'Always You',
    quote: 'Always You 🤍',
    x: 74,
    y: 16,
    rotate: -5,
  },
  {
    id: 'p4',
    src: '/assets/photos/mahak-4.jpg',
    alt: 'Beautiful',
    quote: 'Beautiful 🌸',
    x: 18,
    y: 52,
    rotate: 6,
  },
  {
    id: 'p5',
    src: '/assets/photos/mahak-5.jpg',
    alt: 'Dream Girl',
    quote: 'Dream Girl 💫',
    x: 50,
    y: 50,
    rotate: -4,
  },
  {
    id: 'p6',
    src: '/assets/photos/mahak-6.jpg',
    alt: 'Queen',
    quote: 'Queen 👑',
    x: 78,
    y: 54,
    rotate: 7,
  },
];

// 9 photos for the 3-column Scroll Zoom-Out Gallery (3 left, 3 middle, 3 right).
// Index 1 of `middle` is the hero photo that starts full-screen and zooms out into place.
export const ZOOM_GALLERY_PHOTOS = {
  left: [
    { src: '/assets/photos/mahak-2.jpg', alt: 'Mahak gallery left 1' },
    { src: '/assets/photos/mahak-4.jpg', alt: 'Mahak gallery left 2' },
    { src: '/assets/photos/mahak-6.jpg', alt: 'Mahak gallery left 3' },
  ],
  middle: [
    { src: '/assets/photos/mahak-3.jpg', alt: 'Mahak gallery center top' },
    { src: '/assets/photos/mahak-1.jpg', alt: 'Mahak gallery hero center' },
    { src: '/assets/photos/mahak-5.jpg', alt: 'Mahak gallery center bottom' },
  ],
  right: [
    { src: '/assets/photos/mahak-7.jpg', alt: 'Mahak gallery right 1' },
    { src: '/assets/photos/mahak-2.jpg', alt: 'Mahak gallery right 2' },
    { src: '/assets/photos/mahak-4.jpg', alt: 'Mahak gallery right 3' },
  ],
};
