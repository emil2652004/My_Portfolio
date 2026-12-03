/** Centred page container with consistent gutters. */
export function Container({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag className={`container-page ${className}`} {...props}>
      {children}
    </Tag>
  );
}

/** Page section: anchor id + consistent vertical rhythm + container. */
export function Section({ id, className = '', containerClassName = '', children, ...props }) {
  return (
    <section id={id} className={`section-y relative ${className}`} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
