import ParticleField from './ParticleField';

/**
 * Site-wide backdrop, identical to the hero's: navy gradient base, blue / violet radial washes,
 * a faint grid, two soft glows that drift slowly, and the hero's twinkling particle field. Fixed, so it stays put while sections scroll over it.
 */
export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(70% 55% at 85% 35%, rgba(54,123,255,0.16) 0%, transparent 70%), radial-gradient(55% 50% at 5% 100%, rgba(146,85,255,0.14) 0%, transparent 70%), linear-gradient(180deg, #070B18 0%, #04060F 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,170,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(148,170,255,0.055) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 70% 40%, #000 0%, transparent 80%)',
          maskImage: 'radial-gradient(ellipse 75% 70% at 70% 40%, #000 0%, transparent 80%)',
        }}
      />
      <div className="absolute -right-24 top-0 h-[34rem] w-[34rem] max-w-[90vw]">
        <div
          className="bg-glow-a h-full w-full rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(54,123,255,0.28), transparent)' }}
        />
      </div>
      <div className="absolute -left-20 bottom-0 h-[30rem] w-[30rem] max-w-[90vw]">
        <div
          className="bg-glow-b h-full w-full rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(146,85,255,0.22), transparent)' }}
        />
      </div>
      <ParticleField />
    </div>
  );
}
