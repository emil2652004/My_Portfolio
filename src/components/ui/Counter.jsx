import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap';

/** Number that counts up from 0 every time it scrolls into view (and resets when it leaves). Renders the final value without motion. */
export default function Counter({ to, delay = 0, className = '' }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (prefersReducedMotion()) return undefined;
    const state = { v: 0 };
    el.textContent = '0';
    const ctx = gsap.context(() => {
      const show = () => {
        el.textContent = String(Math.round(state.v));
      };
      const tween = gsap.to(state, {
        v: to,
        duration: 1.6,
        delay,
        ease: 'power3.out',
        paused: true,
        onUpdate: show,
        // a tiny settle-pop when the final value lands
        onComplete: () => gsap.fromTo(el, { scale: 1.14 }, { scale: 1, duration: 0.45, ease: 'back.out(3)', transformOrigin: 'left center' }),
      });
      // explicit callbacks: replay from 0 on every entry (scrolling down or back up), reset on exit
      const play = () => {
        state.v = 0;
        show();
        gsap.set(el, { scale: 1 });
        tween.restart(true, false);
      };
      const reset = () => {
        tween.pause(0);
        state.v = 0;
        show();
      };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 92%',
        end: 'bottom 8%',
        onEnter: play,
        onEnterBack: play,
        onLeave: reset,
        onLeaveBack: reset,
      });
    }, el);
    return () => {
      ctx.revert();
      el.textContent = String(to);
    };
  }, [to]);

  return (
    <span ref={ref} className={`inline-block tabular-nums ${className}`}>
      {to}
    </span>
  );
}
