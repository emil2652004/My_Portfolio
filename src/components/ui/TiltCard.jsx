import { useRef } from 'react';
import { hasFinePointer, prefersReducedMotion } from '../../lib/gsap';

/**
 * Wrapper that tilts in 3D toward the pointer and shows a moving glare. Mouse only:
 * touch and reduced-motion users get a static card (hover/focus styles still apply).
 */
export default function TiltCard({ as: Tag = 'div', max = 7, className = '', children, ...props }) {
  const ref = useRef(null);

  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || !hasFinePointer() || prefersReducedMotion()) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${((0.5 - py) * max * 2).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${((px - 0.5) * max * 2).toFixed(2)}deg`);
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    el.dataset.tilting = 'true';
  };

  const onLeave = () => {
    const el = ref.current;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    delete el.dataset.tilting;
  };

  return (
    <Tag
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group/tilt relative [transform-style:preserve-3d] [transform:perspective(1000px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] transition-transform duration-500 ease-out data-[tilting=true]:duration-100 ${className}`}
      {...props}
    >
      {children}
      {/* glare */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-data-[tilting=true]/tilt:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--gx,50%) var(--gy,50%), rgba(146,170,255,0.14), transparent 55%)' }}
      />
    </Tag>
  );
}
