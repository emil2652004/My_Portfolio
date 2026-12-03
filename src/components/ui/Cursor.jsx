import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const INTERACTIVE = 'a, button, summary, [role="button"], label[for], [data-cursor]';
const TEXT_FIELD = 'input, textarea, select';

/**
 * Desktop-only cursor follower: a trailing ring plus a dot that grows over interactive elements.
 * The native cursor stays visible (so nothing is lost for usability); the layer is decorative,
 * never intercepts pointer events, and is not rendered for touch or reduced-motion users.
 */
export default function Cursor() {
  const [enabled] = useState(
    () =>
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const ring = ringRef.current;
    const dot = dotRef.current;
    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'none' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'none' });

    let visible = false;
    const show = (on) => {
      if (visible === on) return;
      visible = on;
      gsap.to([ring, dot], { opacity: on ? 1 : 0, duration: 0.25, overwrite: 'auto' });
    };
    const state = (scale, dotScale) => {
      gsap.to(ring, { scale, duration: 0.3, ease: 'power3.out', overwrite: 'auto' });
      gsap.to(dot, { scale: dotScale, duration: 0.3, ease: 'power3.out', overwrite: 'auto' });
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (!visible) {
        gsap.set([ring, dot], { x: e.clientX, y: e.clientY });
        show(true);
      }
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
    };
    const onOver = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      if (t.closest(TEXT_FIELD)) state(0.4, 0);
      else if (t.closest(INTERACTIVE)) state(1.7, 0.5);
      else state(1, 1);
    };
    const onDown = () => gsap.to(ring, { scale: '*=0.8', duration: 0.15, overwrite: 'auto' });
    const onUp = (e) => onOver(e);
    const onLeave = () => show(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf([ring, dot]);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true" data-custom-cursor className="pointer-events-none fixed left-0 top-0 z-[90]">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border border-cyan-300/60 bg-cyan-300/[0.04]"
      />
      <div ref={dotRef} className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan-300" />
    </div>
  );
}
