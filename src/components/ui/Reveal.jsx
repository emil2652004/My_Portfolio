import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/gsap';

/**
 * Fades/slides content in once when it scrolls into view (GSAP ScrollTrigger).
 * With `stagger`, animates the descendants marked `data-reveal` one after another instead of the wrapper.
 */
export default function Reveal({ as: Tag = 'div', y = 28, stagger = 0, delay = 0, className = '', children, ...props }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const el = ref.current;
    const ctx = gsap.context(() => {
      const targets = stagger ? el.querySelectorAll('[data-reveal]') : el;
      if (stagger && !targets.length) return;
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 0.9,
        delay,
        stagger,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [y, stagger, delay]);

  return (
    <Tag ref={ref} className={className} {...props}>
      {children}
    </Tag>
  );
}
