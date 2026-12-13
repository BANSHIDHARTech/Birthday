function loadImage(src, timeoutMs = 4500) {
  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      resolve({ src, ok });
    };
    const timer = setTimeout(() => finish(false), timeoutMs);
    img.onload = () => {
      clearTimeout(timer);
      finish(true);
    };
    img.onerror = () => {
      clearTimeout(timer);
      finish(false);
    };
    img.src = src;
  });
}

export async function preloadAssets(urls) {
  return Promise.all(urls.map((url) => loadImage(url)));
}

export function preloadInBackground(urls) {
  const schedule =
    typeof window !== 'undefined' && 'requestIdleCallback' in window
      ? (fn) => window.requestIdleCallback(fn, { timeout: 1500 })
      : (fn) => setTimeout(fn, 250);

  schedule(() => {
    urls.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  });
}
