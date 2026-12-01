/** Runs cb now, or after the preloader has lifted (the `app:ready` event). Returns a cleanup. */
export function whenReady(cb: () => void) {
  if (!document.documentElement.classList.contains('is-loading')) { cb(); return () => {}; }
  const h = () => cb();
  window.addEventListener('app:ready', h, { once: true });
  return () => window.removeEventListener('app:ready', h);
}
