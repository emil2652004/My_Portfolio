const variants = {
  neutral: 'border-line bg-white/[0.04] text-muted',
  blue: 'border-brand-500/30 bg-brand-500/10 text-brand-300',
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  cyan: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
};

const dots = {
  neutral: 'bg-dim',
  blue: 'bg-brand-400',
  violet: 'bg-violet-400',
  cyan: 'bg-cyan-400',
};

/** Small label for tags, tech stack and status. Square-ish radius on purpose (pills are not used). */
export default function Badge({ variant = 'neutral', dot = false, className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-display text-xs font-medium leading-none ${variants[variant]} ${className}`}
    >
      {dot && <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dots[variant]}`} />}
      {children}
    </span>
  );
}
