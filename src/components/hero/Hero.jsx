import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import Button from '../ui/Button';
import FallbackVisual from './FallbackVisual';
import { isAppReady, onAppReady } from '../../lib/appReady';

// The three.js chunk (~125 KB gz) is only fetched after first paint, on capable devices.
const HeroScene = lazy(() => import('./HeroScene'));

const STOPS = ['#3DD9FF', '#367BFF', '#9255FF'];
const lerpHex = (a, b, t) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(',')})`;
};
const gradientAt = (t) => (t < 0.5 ? lerpHex(STOPS[0], STOPS[1], t * 2) : lerpHex(STOPS[1], STOPS[2], (t - 0.5) * 2));

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function canRun3D() {
  if (prefersReducedMotion()) return false;
  const nav = navigator;
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory && nav.deviceMemory <= 2) return false;
  if (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) return false;
  return true;
}

/** One word, split into per-letter spans for the GSAP reveal. `gradient` colours letters along the accent ramp. */
function Word({ text, gradient = false }) {
  const chars = [...text];
  return (
    <span className="block">
      {chars.map((ch, i) => (
        <span key={i} aria-hidden="true" className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
          <span
            data-char
            className="inline-block will-change-transform"
            style={gradient ? { color: gradientAt(chars.length === 1 ? 0 : i / (chars.length - 1)) } : undefined}
          >
            {ch}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const rootRef = useRef(null);
  const scrollHintRef = useRef(null);
  const [mount3D, setMount3D] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduced] = useState(() => prefersReducedMotion());
  const [first, ...rest] = profile.name.split(' ');
  const last = rest.join(' ');

  // Start loading the 3D scene once the browser is idle, so it never competes with first paint.
  useEffect(() => {
    if (!canRun3D()) return undefined;
    const start = () => setMount3D(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 500);
    return () => clearTimeout(id);
  }, []);

  // GSAP entrance timeline + ambient lighting + pointer parallax
  useLayoutEffect(() => {
    if (reduced) return undefined;
    const root = rootRef.current;

    const ctx = gsap.context(() => {
      // held until the loading screen starts fading so the intro is actually seen
      const tl = gsap.timeline({ paused: !isAppReady(), defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } });
      tl.from('[data-anim=visual]', { opacity: 0, scale: 0.9, duration: 1.6, ease: 'power2.out' }, 0)
        .from('[data-char]', { yPercent: 115, duration: 1.05, stagger: 0.05, ease: 'power4.out' }, 0.3)
        .from('[data-anim=rule]', { scaleX: 0, transformOrigin: 'left center', duration: 0.9 }, '-=0.55')
        .from('[data-anim=role]', { y: 18, opacity: 0, duration: 0.7 }, '-=0.6')
        .from('[data-anim=intro]', { y: 18, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('[data-anim=cta]', { y: 16, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.45')
        .from('[data-anim=scroll]', { opacity: 0, duration: 0.8 }, '-=0.2');

      const offReady = onAppReady(() => tl.play());

      // pointer parallax (fine pointers only)
      if (window.matchMedia('(pointer: fine)').matches) {
        const opts = { duration: 1.4, ease: 'power3.out' };
        const visX = gsap.quickTo('[data-parallax=visual]', 'x', opts);
        const visY = gsap.quickTo('[data-parallax=visual]', 'y', opts);
        const onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          visX(nx * -24);
          visY(ny * -18);
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        return () => {
          offReady();
          window.removeEventListener('pointermove', onMove);
        };
      }
      return offReady;
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  // fade the scroll hint as the user leaves the hero
  useEffect(() => {
    const el = scrollHintRef.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (el) el.style.opacity = String(Math.max(0, 1 - window.scrollY / 160));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const sceneActive = mount3D && !failed;
  const loading = sceneActive && !ready;

  return (
    <section
      id="hero"
      ref={rootRef}
      aria-labelledby="hero-title"
      className="relative isolate -mt-[var(--nav-h)] flex min-h-[100svh] flex-col justify-end overflow-hidden pb-28 pt-[calc(var(--nav-h)+1rem)] lg:justify-center lg:pb-24"
    >
      {/* Backdrop (gradients, grid, drifting glows) is the site-wide <Background />, shared with every section. */}

      {/* ---- Visual: static SVG until (and unless) the WebGL scene is ready ---- */}
      <div aria-hidden="true" data-anim="visual" className="pointer-events-none absolute inset-0 -z-10">
        <div data-parallax="visual" className="absolute inset-0">
          <div
            className={`absolute left-1/2 top-[11%] w-[15rem] -translate-x-1/2 transition-opacity duration-1000 sm:w-[18rem] lg:left-auto lg:right-[5%] lg:top-1/2 lg:w-[min(42vw,36rem)] lg:translate-x-0 lg:-translate-y-1/2 ${
              sceneActive && ready ? 'opacity-0' : 'opacity-100 max-lg:opacity-60'
            }`}
          >
            <FallbackVisual animate={!reduced} />
          </div>
          {sceneActive && (
            <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100 max-lg:opacity-60' : 'opacity-0'}`}>
              <Suspense fallback={null}>
                <HeroScene onReady={() => setReady(true)} onFail={() => setFailed(true)} />
              </Suspense>
            </div>
          )}
        </div>
      </div>

      {/* readability scrim over the visual (left on desktop, bottom on mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[5] bg-gradient-to-t from-ink-950 via-ink-950/55 to-transparent lg:bg-gradient-to-r lg:from-ink-950/90 lg:via-ink-950/45 lg:to-transparent"
      />

      {/* ---- Copy ---- */}
      <div className="container-page relative">
        <div className="max-w-3xl">
          <h1 id="hero-title" aria-label={profile.name} className="glitch font-display text-hero text-fg">
            <Word text={first} />
            <Word text={last} gradient />
          </h1>

          <div data-anim="rule" aria-hidden="true" className="mt-7 h-px w-28 bg-brand-accent" />

          <p data-anim="role" className="mt-6 font-display text-xl font-medium text-fg sm:text-xl">
            {profile.role}
            <span aria-hidden="true" className="mx-3 text-brand-400">/</span>
            <span className="text-muted">{profile.roleSecondary}</span>
          </p>

          <p data-anim="intro" className="mt-4 max-w-xl text-lead text-muted">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <div data-anim="cta">
              <Button href="#projects" size="lg" icon={ArrowRight} className="w-full sm:w-auto">
                Explore Projects
              </Button>
            </div>
            <div data-anim="cta">
              <Button href="#contact" variant="secondary" size="lg" icon={Mail} className="w-full sm:w-auto">
                Contact Me
              </Button>
            </div>
          </div>

        </div>
      </div>

      {/* ---- Scroll indicator ---- */}
      <div data-anim="scroll" className="absolute inset-x-0 bottom-6 flex justify-center">
        <div ref={scrollHintRef}>
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-2 rounded-control px-3 py-2 text-dim transition-colors hover:text-fg"
          >
            <span className="font-display text-[0.6875rem] uppercase tracking-[0.2em]">Scroll</span>
            <span className="flex h-9 w-[1.375rem] justify-center rounded-full border border-line-strong pt-2 transition-colors group-hover:border-brand-400/70">
              <span className="h-1.5 w-[3px] animate-scroll-dot rounded-full bg-cyan-400" />
            </span>
          </a>
        </div>
      </div>

      {/* non-blocking loading indicator: only while the 3D chunk is fetched/initialised */}
      {loading && (
        <div aria-hidden="true" className="absolute bottom-6 right-5 hidden items-center gap-3 text-dim sm:flex lg:right-8">
          <span className="font-display text-[0.6875rem] uppercase tracking-[0.2em]">Initialising 3D</span>
          <span className="relative h-px w-14 overflow-hidden bg-line-strong">
            <span className="absolute inset-y-0 left-0 w-1/3 animate-load-bar bg-brand-accent" />
          </span>
        </div>
      )}

      {/* blend into the next section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-ink-950" />
    </section>
  );
}
