import { ArrowUp } from 'lucide-react';
import { navLinks, profile } from '../data/profile';
import SocialIcons from './ui/SocialIcons';
import LogoMark from './ui/LogoMark';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-ink-950/70">
      {/* glowing top edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent shadow-[0_0_16px_2px_rgba(61,217,255,0.35)]"
      />

      <div className="container-page flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
        <a href="#hero" className="flex items-center gap-2.5 rounded-control" aria-label={`${profile.name}, back to top`}>
          <LogoMark className="h-7 w-7 rounded-control" />
          <span className="font-display text-sm font-semibold text-fg">{profile.name}</span>
        </a>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {navLinks
              .filter((l) => l.id !== 'hero')
              .map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="inline-block py-1 font-display text-sm text-muted transition-colors hover:text-cyan-300">
                    {l.label}
                  </a>
                </li>
              ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <SocialIcons compact />
          <a
            href="#hero"
            aria-label="Back to top"
            className="group ml-1 flex h-9 w-9 items-center justify-center rounded-control bg-brand-fill text-white shadow-glow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-glow"
          >
            <ArrowUp aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* the page already reserves room below for the fixed journey bar */}
      <div className="border-t border-line">
        <p className="container-page py-3 text-xs text-dim">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
