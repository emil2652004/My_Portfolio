const paddings = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

/**
 * Glass card. One radius (rounded-card). `interactive` adds a gradient hairline +
 * subtle lift on hover; use it only for cards that are links or expandable.
 */
export default function Card({
  as: Tag = 'div',
  interactive = false,
  padding = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <Tag
      className={`glass hud relative rounded-card ${paddings[padding]} ${
        interactive
          ? 'gradient-border transition-[transform,background-color] duration-300 ease-out hover:-translate-y-0.5 hover:bg-ink-700/60'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
