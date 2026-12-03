import { useEffect } from 'react';

/**
 * Makes an element drift slightly toward the pointer. Uses the CSS `translate` property (so it never
 * clobbers Tailwind transforms) and only runs with a fine pointer and no reduced-motion preference.
 */
export function useMagnetic(ref, { strength = 0.25, enabled = true } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let rect;
    const enter = () => {
      rect = el.getBoundingClientRect(); // measured before any offset is applied
    };
    const move = (e) => {
      if (!rect) enter();
      const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    };
    const leave = () => {
      rect = null;
      el.style.translate = '';
    };
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      el.style.translate = '';
    };
  }, [ref, strength, enabled]);
}
