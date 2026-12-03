import { useEffect, useRef, useState } from 'react';
import { FileText, Menu, Send, X } from 'lucide-react';
import { navLinks, profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import Button from './ui/Button';
import LogoMark from './ui/LogoMark';

// Page order, including sections that have no nav link (Education), so the highlight clears
// instead of lingering on "Projects" while the reader is in Education.
const sectionIds = ['hero', 'about', 'skills', 'experience', 'company-projects', 'projects', 'education', 'contact'];

function Logo({ onClick }) {
  return (
    <a
      href="#hero"
      onClick={onClick}
      aria-label={`${profile.name} — back to top`}
      className="group flex shrink-0 items-center gap-3 whitespace-nowrap rounded-control"
    >
      <LogoMark className="h-9 w-9 rounded-control shadow-glow-sm" />
      <span className="font-display text-[1.0625rem] font-semibold tracking-tight text-fg">
        {profile.name}
      </span>
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const active = useActiveSection(sectionIds);

  // scrolled state
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // close the mobile menu on Escape (and return focus) or when the viewport becomes desktop
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => e.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-ink-800 focus:px-4 focus:py-2 focus:text-fg"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50">
        <nav
          aria-label="Primary"
          className={`relative border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
            scrolled || open
              ? 'border-line bg-ink-950/75 backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          }`}
        >
          <div className="container-page flex h-16 items-center justify-between">
            <Logo onClick={close} />

            {/* Desktop */}
            <div className="hidden items-center gap-1 lg:flex">
              <ul className="flex items-center gap-1">
                {navLinks.map((link) => {
                  const isActive = active === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`relative block rounded-control px-3.5 py-2 font-display text-sm font-medium transition-colors duration-200 ${
                          isActive ? 'text-fg' : 'text-muted hover:text-fg'
                        }`}
                      >
                        {link.label}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-3.5 -bottom-px h-px origin-left bg-brand-accent transition-transform duration-300 ease-out ${
                            isActive ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <span aria-hidden="true" className="mx-3 h-5 w-px bg-line-strong" />

              {profile.resumeUrl && (
                <Button href={profile.resumeUrl} variant="ghost" size="sm" icon={FileText} iconPosition="left" download>
                  Resume
                </Button>
              )}
              <Button href="#contact" size="sm" icon={Send}>
                Let&rsquo;s talk
              </Button>
            </div>

            {/* Mobile toggle */}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-10 w-10 items-center justify-center rounded-control border border-line bg-white/[0.04] text-fg transition-colors hover:border-brand-400/60 lg:hidden"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Mobile panel */}
        {open && (
          <div id="mobile-menu" className="lg:hidden">
            <div className="animate-menu-in border-b border-line bg-ink-950/95 backdrop-blur-xl">
              <ul className="container-page flex flex-col py-3">
                {navLinks.map((link, i) => {
                  const isActive = active === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={close}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex items-center justify-between rounded-control px-3 py-3.5 font-display text-lg font-medium transition-colors ${
                          isActive ? 'bg-white/[0.05] text-fg' : 'text-muted hover:bg-white/[0.04] hover:text-fg'
                        }`}
                      >
                        <span className="flex items-center gap-4">
                          <span className="w-5 text-xs text-dim">{String(i + 1).padStart(2, '0')}</span>
                          {link.label}
                        </span>
                        {isActive && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan-400" />}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="container-page flex flex-col gap-3 pb-5 pt-2 sm:flex-row">
                <Button href="#contact" onClick={close} size="lg" icon={Send} className="w-full sm:w-auto">
                  Let&rsquo;s talk
                </Button>
                {profile.resumeUrl && (
                  <Button href={profile.resumeUrl} variant="secondary" size="lg" icon={FileText} iconPosition="left" download className="w-full sm:w-auto">
                    Resume
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
