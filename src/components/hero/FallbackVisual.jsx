// Static (SVG) stand-in for the 3D object. Shown while the WebGL chunk loads and permanently when
// WebGL is unavailable, the device is low-powered, data-saver is on, or reduced motion is requested.

const polar = (r, deg, c = 200) => {
  const a = (deg * Math.PI) / 180;
  return [c + r * Math.cos(a), c + r * Math.sin(a)];
};
const hex = (r, offset = -90) => Array.from({ length: 6 }, (_, i) => polar(r, offset + i * 60));
const pts = (arr) => arr.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');

const outer = hex(150);
const mid = hex(92, -60);
const inner = hex(44);

export default function FallbackVisual({ animate = true, className = '' }) {
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className={`${animate ? 'animate-float-y' : ''} ${className}`}
      fill="none"
    >
      <defs>
        <linearGradient id="hv-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3DD9FF" />
          <stop offset="0.5" stopColor="#367BFF" />
          <stop offset="1" stopColor="#9255FF" />
        </linearGradient>
        <radialGradient id="hv-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#367BFF" stopOpacity="0.28" />
          <stop offset="0.6" stopColor="#9255FF" stopOpacity="0.08" />
          <stop offset="1" stopColor="#9255FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="200" r="195" fill="url(#hv-glow)" />

      <ellipse cx="200" cy="200" rx="185" ry="62" stroke="#3DD9FF" strokeOpacity="0.45" transform="rotate(-24 200 200)" />
      <ellipse cx="200" cy="200" rx="170" ry="52" stroke="#9255FF" strokeOpacity="0.45" transform="rotate(38 200 200)" />

      <g stroke="url(#hv-stroke)" strokeWidth="1.25" strokeLinejoin="round">
        <polygon points={pts(outer)} />
        <polygon points={pts(mid)} strokeOpacity="0.85" />
        <polygon points={pts(inner)} />
        {outer.map((p, i) => (
          <line key={`o${i}`} x1={p[0]} y1={p[1]} x2={mid[(i + 5) % 6][0]} y2={mid[(i + 5) % 6][1]} strokeOpacity="0.55" />
        ))}
        {mid.map((p, i) => (
          <line key={`m${i}`} x1={p[0]} y1={p[1]} x2={inner[i][0]} y2={inner[i][1]} strokeOpacity="0.55" />
        ))}
      </g>

      <polygon points={pts(inner)} fill="url(#hv-stroke)" fillOpacity="0.18" />
      {[[58, 120], [338, 92], [352, 262], [70, 300], [210, 28]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 ? 2.5 : 3.5} fill={i % 2 ? '#9255FF' : '#3DD9FF'} fillOpacity="0.85" />
      ))}
    </svg>
  );
}
