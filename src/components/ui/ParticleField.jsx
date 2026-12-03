import { useEffect, useRef } from 'react';

const COLORS = ['54,123,255', '146,85,255', '61,217,255']; // blue, violet, cyan (design tokens)

// Each colour's soft dot is painted once into a small sprite; frames then just blit it (much cheaper than
// building a radial gradient per particle per frame).
const SPRITE = 32;
function makeSprites() {
  return COLORS.map((c) => {
    const s = document.createElement('canvas');
    s.width = SPRITE;
    s.height = SPRITE;
    const g = s.getContext('2d');
    const grad = g.createRadialGradient(SPRITE / 2, SPRITE / 2, 0, SPRITE / 2, SPRITE / 2, SPRITE / 2);
    grad.addColorStop(0, `rgba(${c},1)`);
    grad.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, SPRITE, SPRITE);
    return s;
  });
}

/**
 * Site-wide twinkling particle field, the same look as the hero's: soft blue / violet dots (a few cyan)
 * that drift slowly, twinkle, and shift with the pointer at two depths. A light 2D canvas, so it adds no
 * second WebGL context. Pauses when the tab is hidden; not rendered for reduced-motion users.
 */
export default function ParticleField() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d', { alpha: true });
    const sprites = makeSprites();
    const coarse = window.matchMedia('(max-width: 767px)').matches || window.matchMedia('(pointer: coarse)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2);

    let w = 0;
    let h = 0;
    let particles = [];

    const build = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(w * h, 2_000_000) / (coarse ? 20000 : 9000));
      particles = Array.from({ length: count }, () => {
        const r = Math.random();
        const near = Math.random() < 0.15; // a few larger, faster-parallax particles
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          size: near ? 1.8 + Math.random() * 1.4 : 0.6 + Math.random() * 1.2,
          depth: near ? 1 : 0.35,
          seed: Math.random(),
          sprite: sprites[r < 0.45 ? 0 : r < 0.85 ? 1 : 2],
        };
      });
    };

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onPointer = (e) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    let raf = 0;
    let last = performance.now();
    let t = 0;
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt;
      const k = 1 - Math.exp(-dt * 4);
      cur.x += (target.x - cur.x) * k;
      cur.y += (target.y - cur.y) * k;

      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      for (const p of particles) {
        const px = p.x + Math.cos(t * 0.22 + p.seed * 12) * 14 - cur.x * 40 * p.depth;
        const py = p.y + Math.sin(t * 0.3 + p.seed * 6.28) * 18 - cur.y * 26 * p.depth;
        const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 1.1 + p.seed * 30));
        const d = p.size * 4.4;
        ctx.globalAlpha = a;
        ctx.drawImage(p.sprite, px - d / 2, py - d / 2, d, d);
      }
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    const onResize = () => build();

    build();
    start();
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
