import { useEffect } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * Parallax for the pixel sky: as the page scrolls, the sky's layers move at
 * different speeds, so the farthest looks farthest. Sets three whole-pixel
 * CSS variables on <html>, read by .px-sky (see index.css):
 *   --sky-far  stars              (moves the most: farthest away)
 *   --sky-mid  sky art: moon and cloud bank
 *   --sky-near drifting clouds    (moves the least: closest)
 * Only the first screenful matters (that's where the sky is), so updates
 * stop past it. Off for reduced motion: the variables stay at 0.
 */
const RANGE_PX = 900;
const SPEED = { far: 0.5, mid: 0.3, near: 0.15 } as const;

export function useSkyParallax(): void {
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const root = document.documentElement;
    const set = (y: number) => {
      root.style.setProperty('--sky-far', `${Math.round(y * SPEED.far)}px`);
      root.style.setProperty('--sky-mid', `${Math.round(y * SPEED.mid)}px`);
      root.style.setProperty('--sky-near', `${Math.round(y * SPEED.near)}px`);
    };
    if (reduced) {
      set(0);
      return;
    }
    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const y = Math.min(Math.max(window.scrollY, 0), RANGE_PX);
      if (y === last) return;
      last = y;
      set(y);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);
}
