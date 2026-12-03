import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/gsap';

/**
 * Vertical timeline. The glowing line draws itself as the list scrolls through the viewport (scrubbed),
 * and each item pops in when reached. Children should be <TimelineItem>s.
 */
export function Timeline({ className = '', children }) {
  const listRef = useRef(null);
  const lineRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const list = listRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: { trigger: list, start: 'top 70%', end: 'bottom 65%', scrub: 0.5 },
        },
      );
      list.querySelectorAll('[data-tl-item]').forEach((item) => {
        gsap.from(item, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: item, start: 'top 85%', once: true },
        });
        gsap.from(item.querySelector('[data-tl-node]'), {
          scale: 0,
          duration: 0.6,
          ease: 'back.out(2.5)',
          scrollTrigger: { trigger: item, start: 'top 85%', once: true },
        });
      });
    }, list);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={listRef} className={`relative space-y-6 pl-10 md:pl-14 ${className}`}>
      <span aria-hidden="true" className="absolute bottom-2 left-[0.6875rem] top-2 w-px bg-line md:left-[1.1875rem]" />
      <span
        ref={lineRef}
        aria-hidden="true"
        className="absolute bottom-2 left-[0.6875rem] top-2 w-px bg-gradient-to-b from-cyan-400 via-brand-500 to-violet-500 shadow-[0_0_10px_rgba(54,123,255,0.7)] md:left-[1.1875rem]"
      />
      {children}
    </ol>
  );
}

export function TimelineItem({ accent = 'blue', className = '', children }) {
  const dot = accent === 'violet' ? 'bg-violet-400 shadow-[0_0_0_4px_rgba(146,85,255,0.2)]' : 'bg-brand-400 shadow-[0_0_0_4px_rgba(54,123,255,0.2)]';
  return (
    <li data-tl-item className={`relative ${className}`}>
      <span
        data-tl-node
        aria-hidden="true"
        className={`absolute -left-[2.22rem] top-6 h-[0.8125rem] w-[0.8125rem] rounded-full md:-left-[2.78rem] md:top-7 md:h-4 md:w-4 ${dot}`}
      />
      {children}
    </li>
  );
}
