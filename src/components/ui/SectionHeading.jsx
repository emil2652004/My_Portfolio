import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/gsap';

/** Splits the title into words, flagging the ones that belong to an accent phrase (a string or a list of them). */
function tokenize(title, accent) {
  const phrases = (Array.isArray(accent) ? accent : [accent]).filter((p) => p && title.includes(p));
  if (!phrases.length) return title.split(/\s+/).filter(Boolean).map((w) => ({ w, hl: false }));
  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pieces = title.split(new RegExp(`(${escaped.join('|')})`));
  const words = [];
  pieces.forEach((piece) => {
    const hl = phrases.includes(piece);
    piece.split(/\s+/).filter(Boolean).forEach((w) => words.push({ w, hl }));
  });
  return words;
}

/**
 * Section heading: numbered eyebrow, title with one accented phrase, optional description.
 * On scroll the eyebrow rule draws, the title words rise out of their masks and the copy fades up.
 * Left-aligned by default (avoids the centred "template" look).
 *
 *   <SectionHeading index="02" eyebrow="Skills" title="Tools I build with" accent="build" />
 */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
  as: Tag = 'h2',
  animate = true,
  className = '',
}) {
  const ref = useRef(null);
  const words = tokenize(title, accent);

  useLayoutEffect(() => {
    if (!animate || prefersReducedMotion()) return undefined;
    const el = ref.current;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
      // only animate the parts this heading actually renders (GSAP warns on missing targets)
      const has = (sel) => el.querySelector(sel);
      if (has('[data-hd=eyebrow]')) tl.from('[data-hd=eyebrow]', { opacity: 0, x: -12, duration: 0.6 }, 0);
      if (has('[data-hd=rule]')) tl.from('[data-hd=rule]', { scaleX: 0, transformOrigin: 'left center', duration: 0.8 }, 0.05);
      tl.from('[data-hw]', { yPercent: 115, duration: 0.9, stagger: 0.07, ease: 'power4.out' }, 0.1);
      if (has('[data-hd=desc]')) tl.from('[data-hd=desc]', { opacity: 0, y: 16, duration: 0.7 }, 0.45);
    }, el);
    return () => ctx.revert();
  }, [animate]);

  return (
    <header ref={ref} className={`mb-7 max-w-2xl md:mb-9 ${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}>
      {(index || eyebrow) && (
        <p className={`eyebrow mb-4 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
          {index && <span data-hd="eyebrow" className="text-dim">{index}</span>}
          {index && <span data-hd="rule" aria-hidden="true" className="h-px w-8 bg-brand-accent opacity-70" />}
          {eyebrow && <span data-hd="eyebrow">{eyebrow}</span>}
        </p>
      )}
      <Tag className="text-h2 text-fg" aria-label={title}>
        {words.map(({ w, hl }, i) => (
          <span key={i} aria-hidden="true" className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
            <span data-hw className={`inline-block will-change-transform ${hl ? (animate ? 'text-gradient text-gradient-shimmer' : 'text-gradient') : ''}`}>
              {w}
            </span>
            {i < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </Tag>
      {description && (
        <p data-hd="desc" className="mt-4 text-lead text-muted">
          {description}
        </p>
      )}
    </header>
  );
}
