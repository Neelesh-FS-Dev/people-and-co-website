import Lenis from 'lenis';

// One Lenis instance for the whole site. Skipped entirely for reduced-motion users,
// who keep native scrolling.
let lenis: Lenis | null = null;
let rafId = 0;

export function startSmoothScroll(): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  const raf = (time: number) => {
    lenis?.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);

  return () => {
    cancelAnimationFrame(rafId);
    lenis?.destroy();
    lenis = null;
  };
}

/** Pause smooth scrolling (e.g. while the mobile drawer is open). */
export function pauseSmoothScroll(): void {
  lenis?.stop();
}

export function resumeSmoothScroll(): void {
  lenis?.start();
}

/** Jump to a position without animation, falling back to native scrolling when Lenis is off. */
export function jumpTo(y: number): void {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo({ top: y, left: 0, behavior: 'instant' });
}
