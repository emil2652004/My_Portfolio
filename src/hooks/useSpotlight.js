import { useEffect } from 'react';

/**
 * Pointer-following light on glass cards: one delegated listener writes --mx/--my onto the hovered
 * .glass element; the matching CSS (index.css) turns that into a soft radial highlight.
 * Fine pointers only, nothing for touch or reduced motion.
 */
export function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const onMove = (e) => {
      const card = e.target instanceof Element ? e.target.closest('.glass, .glass-strong') : null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);
}
