import { useCallback, useEffect, useState } from 'react';
import { SkipForward } from 'lucide-react';
import { profile } from '../../data/profile';
import { markAppReady } from '../../lib/appReady';
import LogoMark from './LogoMark';

// Terminal-style boot sequence. Purely cosmetic lines; the exit also waits for web fonts.
const LINES = [
  'mounting portfolio.sys',
  'loading typefaces',
  'compiling interface',
  'warming up 3D scene',
  `opening ${profile.name.toLowerCase()}`,
];
const STEP_MS = 260;
const MAX_MS = 2800; // never hold the page hostage

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Boot screen shown on every page load (skipped only for reduced motion).
 * "Skip intro" button / Esc dismisses it at any time. Hero animation starts as it fades out.
 */
export default function Loader() {
  const [phase, setPhase] = useState(() => (reducedMotion() ? 'gone' : 'show')); // show -> leaving -> gone
  const [count, setCount] = useState(0);

  const finish = useCallback(() => {
    markAppReady();
    setPhase((p) => (p === 'show' ? 'leaving' : p));
  }, []);

  useEffect(() => {
    if (phase === 'gone') markAppReady();
  }, [phase]);

  // type the lines out one by one
  useEffect(() => {
    if (phase !== 'show') return undefined;
    const id = setInterval(() => setCount((c) => Math.min(c + 1, LINES.length)), STEP_MS);
    return () => clearInterval(id);
  }, [phase]);

  // leave once every line is printed and fonts are ready (or the hard cap hits)
  useEffect(() => {
    if (phase !== 'show') return undefined;
    let cancelled = false;
    const done = count >= LINES.length ? Promise.resolve(document.fonts?.ready) : new Promise(() => {});
    const cap = setTimeout(() => !cancelled && finish(), MAX_MS);
    done.then(() => !cancelled && setTimeout(() => !cancelled && finish(), 350));
    return () => {
      cancelled = true;
      clearTimeout(cap);
    };
  }, [phase, count, finish]);

  useEffect(() => {
    if (phase !== 'show') return undefined;
    const onKey = (e) => e.key === 'Escape' && finish();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, finish]);

  useEffect(() => {
    if (phase !== 'leaving') return undefined;
    const id = setTimeout(() => setPhase('gone'), 700);
    return () => clearTimeout(id);
  }, [phase]);

  if (phase === 'gone') return null;
  const leaving = phase === 'leaving';
  const pct = Math.round((count / LINES.length) * 100);

  return (
    <div
      role="status"
      aria-live="polite"
      inert={leaving}
      className={`fixed inset-0 z-[100] bg-ink-950 transition-[opacity,transform] duration-700 ease-out ${
        leaving ? 'pointer-events-none scale-105 opacity-0' : 'opacity-100'
      }`}
    >
      <span className="sr-only">Loading portfolio</span>

      <button
        type="button"
        onClick={finish}
        className="absolute right-4 top-4 flex h-10 items-center gap-2 rounded-full border border-line-strong bg-white/[0.04] px-4 font-display text-sm font-medium text-fg transition-colors hover:border-brand-400/70 hover:bg-white/[0.08] sm:right-6 sm:top-6"
      >
        Skip intro
        <SkipForward aria-hidden="true" className="h-4 w-4" />
        <kbd className="hidden rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.625rem] text-muted sm:inline">Esc</kbd>
      </button>

      <div aria-hidden="true" className="mx-auto flex h-full w-full max-w-xl flex-col justify-center px-6">
        <div className="relative mb-8 h-12 w-12">
          <span className="absolute inset-0 animate-loader-pulse rounded-card bg-brand-fill blur-xl" />
          <LogoMark className="relative h-12 w-12 rounded-card shadow-glow" />
        </div>

        <p className="mb-4 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-dim">portfolio boot · v1.0</p>
        <ul className="min-h-[9.5rem] space-y-1.5 font-mono text-sm">
          {LINES.slice(0, count).map((line) => (
            <li key={line} className="flex items-baseline gap-2 text-muted">
              <span className="text-brand-400">›</span>
              <span className="truncate">{line}</span>
              <span className="min-w-4 flex-1 overflow-hidden whitespace-nowrap text-line-strong">
                ................................................................
              </span>
              <span className="text-cyan-300">OK</span>
            </li>
          ))}
          {count < LINES.length && (
            <li className="flex items-center gap-2 text-fg">
              <span className="text-brand-400">›</span>
              <span className="h-4 w-2 animate-pulse bg-cyan-300" />
            </li>
          )}
        </ul>

        <div className="mt-6 flex items-center justify-between font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-dim">
          <span>Loading</span>
          <span>{pct}%</span>
        </div>
        <div className="mt-2 h-px overflow-hidden bg-white/10">
          <div className="h-full bg-brand-accent transition-[width] duration-300 ease-out" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
