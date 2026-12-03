import { useRef } from 'react';
import { useMagnetic } from '../../hooks/useMagnetic';

const base =
  'group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-control font-display font-medium ' +
  'transition-[background-color,border-color,box-shadow,transform,translate,color,filter] duration-200 ease-out ' +
  'active:translate-y-px disabled:pointer-events-none disabled:opacity-50';

const variants = {
  // main call to action: the only element that gets a glow
  primary: 'btn-shine bg-brand-fill text-white shadow-glow-sm hover:shadow-glow hover:brightness-110',
  // glass outline
  secondary: 'border border-line-strong bg-white/[0.04] text-fg hover:border-cyan-400/70 hover:bg-white/[0.08] hover:shadow-[0_0_22px_-4px_rgba(61,217,255,0.5)]',
  // text-only
  ghost: 'text-muted hover:bg-white/[0.06] hover:text-fg',
};

const sizes = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-[0.9375rem]',
  lg: 'h-12 px-6 text-base',
};

/**
 * <Button> renders an <a> when `href` is given, otherwise a <button>.
 * External http(s) links open in a new tab safely.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  icon: Icon,
  iconPosition = 'right',
  magnetic,
  className = '',
  children,
  ...props
}) {
  const ref = useRef(null);
  // main + secondary buttons (not the compact nav size or text-only ghosts) are magnetic on desktop
  useMagnetic(ref, { enabled: magnetic ?? (variant !== 'ghost' && size !== 'sm') });
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const iconEl = Icon ? (
    <Icon
      aria-hidden="true"
      className={`h-4 w-4 transition-transform duration-200 ${iconPosition === 'right' ? 'group-hover:translate-x-0.5' : ''}`}
    />
  ) : null;

  const content = (
    <>
      {iconPosition === 'left' && iconEl}
      {children}
      {iconPosition === 'right' && iconEl}
    </>
  );

  if (href) {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button ref={ref} type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
