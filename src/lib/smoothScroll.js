// Lenis smooth scrolling, wired into GSAP's ticker so ScrollTrigger stays in sync.
// Loaded lazily (see App.jsx); never started for reduced-motion users. Touch devices keep native scrolling.
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

export function startSmoothScroll() {
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });

  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // In-page anchors: glide to the section, honouring the sticky-nav offset (CSS scroll-padding-top).
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href^="#"]');
    const href = a?.getAttribute('href');
    if (!href || href === '#' || href === '#main') return; // the skip link keeps native focus behaviour
    let target;
    try {
      target = document.querySelector(href);
    } catch {
      return;
    }
    if (!target) return;
    e.preventDefault();
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const y = href === '#hero' ? 0 : target.getBoundingClientRect().top + window.scrollY - pad;
    lenis.scrollTo(Math.max(0, y), { duration: 1.2 });
    history.pushState(null, '', href);
  };
  document.addEventListener('click', onClick);

  return () => {
    document.removeEventListener('click', onClick);
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
