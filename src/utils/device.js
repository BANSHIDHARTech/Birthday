export function isReducedMotionPreferred() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function isCompactViewport() {
  return typeof window !== 'undefined' && window.innerWidth < 768;
}

export function onVisibilityChange(callback) {
  if (typeof document === 'undefined') return () => {};
  const handler = () => callback(document.hidden);
  document.addEventListener('visibilitychange', handler);
  return () => document.removeEventListener('visibilitychange', handler);
}
