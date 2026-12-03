import { useLayoutEffect, useMemo, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/gsap';

/**
 * Paragraph whose words light up one by one as it scrolls through the viewport (scrubbed).
 * `highlights` is a list of phrases rendered in the accent colour. The text stays real, selectable text.
 */
export default function ScrollText({ text, highlights = [], className = '' }) {
  const ref = useRef(null);

  const words = useMemo(() => {
    const ranges = highlights
      .map((h) => ({ start: text.indexOf(h), end: text.indexOf(h) + h.length }))
      .filter((r) => r.start >= 0);
    const out = [];
    const re = /\S+/g;
    let m;
    while ((m = re.exec(text))) {
      out.push({ word: m[0], hl: ranges.some((r) => m.index >= r.start && m.index < r.end) });
    }
    return out;
  }, [text, highlights]);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const el = ref.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-w]'),
        { opacity: 0.22 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 58%', scrub: 0.6 },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [words]);

  return (
    <p ref={ref} className={className}>
      {words.map(({ word, hl }, i) => (
        <span key={i} data-w className={hl ? 'font-medium text-cyan-300' : undefined}>
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  );
}
