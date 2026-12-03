/** Profile photo used as the site logo. Sized and rounded by the caller via className. */
export default function LogoMark({ className = '' }) {
  return (
    <img
      src="/logo.png"
      alt=""
      aria-hidden="true"
      width="192"
      height="192"
      decoding="async"
      className={`shrink-0 bg-ink-900 object-cover ring-1 ring-cyan-400/40 ${className}`}
    />
  );
}
