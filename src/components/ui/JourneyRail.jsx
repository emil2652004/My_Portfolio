import { useEffect, useRef, useState } from 'react';
import { companyProjects } from '../../data/companyProjects';

// The page as a small journey: a tiny walker travels along the bottom edge as you scroll,
// passing each section on the way to the summit (Contact).
const STAGES = [
  { id: 'hero', label: 'Start' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  ...(companyProjects.length ? [{ id: 'company-projects', label: 'Company' }] : []),
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Summit' },
];

const pad = (n) => String(n).padStart(2, '0');

/** Little stick-figure walker. Legs and arms swing only while `walking`; `back` mirrors it. */
function Walker({ walking, back }) {
  return (
    <svg
      viewBox="0 0 24 32"
      width="18"
      height="24"
      aria-hidden="true"
      className={`walker overflow-visible ${walking ? 'is-walking' : ''}`}
      style={{ transform: back ? 'scaleX(-1)' : undefined }}
    >
      <g fill="none" stroke="#7DE8FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5" r="3.2" fill="#7DE8FF" stroke="none" />
        <path d="M12 9v10" />
        <path className="walker-arm walker-arm-a" d="M12 11l-5 7" />
        <path className="walker-arm walker-arm-b" d="M12 11l5 7" />
        <path className="walker-leg walker-leg-a" d="M12 19l-5 11" />
        <path className="walker-leg walker-leg-b" d="M12 19l5 11" />
      </g>
    </svg>
  );
}

export default function JourneyRail() {
  const [active, setActive] = useState(0);
  const [ticks, setTicks] = useState(() => STAGES.map((_, i) => i / (STAGES.length - 1)));
  const [walking, setWalking] = useState(false);
  const [back, setBack] = useState(false);
  const walkerRef = useRef(null);
  const fillRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    let stopTimer = 0;
    let lastY = window.scrollY;

    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

    // where each section starts along the page (sections mount lazily, so this is re-run a few times)
    const measure = () => {
      const max = maxScroll();
      if (max <= 0) return;
      setTicks(
        STAGES.map((s, i) => {
          const el = document.getElementById(s.id);
          if (!el) return i / (STAGES.length - 1);
          const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.4;
          return Math.min(Math.max(top / max, 0), 1);
        }),
      );
    };

    const update = () => {
      frame = 0;
      const max = maxScroll();
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      if (walkerRef.current) walkerRef.current.style.left = `${progress * 100}%`;
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${progress})`;

      const line = window.innerHeight * 0.4;
      let current = 0;
      STAGES.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      if (max > 0 && window.scrollY >= max - 4) current = STAGES.length - 1;
      setActive(current);
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 1) setBack(y < lastY);
      lastY = y;
      setWalking(true);
      clearTimeout(stopTimer);
      stopTimer = setTimeout(() => setWalking(false), 160);
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      update();
    };

    measure();
    update();
    const timers = [setTimeout(onResize, 800), setTimeout(onResize, 2500)];
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('load', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
      timers.forEach(clearTimeout);
      clearTimeout(stopTimer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <nav aria-label="Page journey" className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-9">
      <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-ink-950/80 to-transparent" />
      <div className="relative mx-auto h-full w-[calc(100%-2.5rem)] max-w-page">
        {/* path + glowing trail */}
        <span aria-hidden="true" className="absolute inset-x-0 bottom-2.5 h-px bg-line-strong" />
        <span
          ref={fillRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-2.5 h-px origin-left scale-x-0 bg-gradient-to-r from-cyan-400 via-brand-500 to-violet-500 shadow-[0_0_8px_rgba(61,217,255,0.7)]"
        />

        {/* stops */}
        {STAGES.map((s, i) => {
          const isActive = i === active;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => go(s.id)}
              aria-label={`Go to ${s.label}`}
              aria-current={isActive ? 'true' : undefined}
              style={{ left: `${ticks[i] * 100}%` }}
              className="group pointer-events-auto absolute bottom-0 flex h-6 w-6 -translate-x-1/2 flex-col items-center justify-end"
            >
              <span
                className={`pointer-events-none absolute -top-5 whitespace-nowrap font-mono text-[0.625rem] uppercase tracking-[0.16em] transition-opacity duration-200 ${
                  isActive ? 'text-cyan-300 opacity-100' : 'text-dim opacity-0 group-hover:opacity-100'
                }`}
              >
                <span className="hidden sm:inline">{pad(i + 1)} · </span>
                {s.label}
              </span>
              <span
                className={`mb-[0.4375rem] block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-2 w-2 bg-cyan-300 shadow-[0_0_10px_2px_rgba(61,217,255,0.7)]'
                    : i < active
                      ? 'h-1.5 w-1.5 bg-brand-400'
                      : 'h-1.5 w-1.5 bg-ink-600 group-hover:bg-brand-400'
                }`}
              />
            </button>
          );
        })}

        {/* the walker, standing on the path */}
        <div
          ref={walkerRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[0.625rem] left-0 -translate-x-1/2 drop-shadow-[0_0_6px_rgba(61,217,255,0.6)]"
        >
          <Walker walking={walking} back={back} />
        </div>
      </div>
    </nav>
  );
}
