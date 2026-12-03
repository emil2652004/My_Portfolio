import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap';
import { skills } from '../../data/skills';

const names = skills.map((s) => s.name);

function Track({ items, reverse }) {
  // The list is rendered twice so the loop can slide exactly -50% without a seam.
  const row = (
    <ul className="flex shrink-0 items-center">
      {items.map((name, i) => (
        <li key={name} className="flex items-center">
          <span
            className={`px-4 font-display text-xl font-semibold tracking-tight md:px-7 md:text-3xl ${
              (i + (reverse ? 1 : 0)) % 2 === 0
                ? 'text-fg/90'
                : 'text-transparent [-webkit-text-stroke:1px_rgba(148,170,255,0.4)]'
            }`}
          >
            {name}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-brand-accent opacity-80" />
        </li>
      ))}
    </ul>
  );
  return (
    <div data-track data-reverse={reverse || undefined} className="flex w-max will-change-transform">
      {row}
      {row}
    </div>
  );
}

/**
 * Decorative skills marquee: two counter-moving rows that speed up with scroll velocity and pause
 * when offscreen. Hidden from assistive tech (the same names live in the Skills section) and not
 * rendered at all for reduced-motion users.
 */
export default function Marquee() {
  const ref = useRef(null);
  const reduced = prefersReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const el = ref.current;
    const ctx = gsap.context(() => {
      const tweens = [...el.querySelectorAll('[data-track]')].map((track) => {
        const reverse = track.hasAttribute('data-reverse');
        return gsap.fromTo(
          track,
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration: 50, ease: 'none', repeat: -1 },
        );
      });
      const speed = { v: 1 };
      const apply = () => tweens.forEach((t) => t.timeScale(speed.v));
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => tweens.forEach((t) => (self.isActive ? t.play() : t.pause())),
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 180, 9);
          gsap.to(speed, {
            v: boost,
            duration: 0.25,
            overwrite: true,
            onUpdate: apply,
            onComplete: () => gsap.to(speed, { v: 1, duration: 1.2, ease: 'power2.out', onUpdate: apply }),
          });
        },
      });
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  if (reduced) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative overflow-hidden border-y border-line py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] md:py-5"
    >
      <Track items={names} />
      <div className="mt-1 md:mt-2">
        <Track items={[...names].reverse()} reverse />
      </div>
    </div>
  );
}
