import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, ExternalLink } from 'lucide-react';
import { getFeaturedProjects, getOtherProjects } from '../../data/projects';
import { Section } from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import TiltCard from '../ui/TiltCard';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsap';

const GithubMark = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

/** Browser-window frame around a real screenshot of the live project. */
function Preview({ project }) {
  const [broken, setBroken] = useState(false);
  const host = project.liveUrl ? new URL(project.liveUrl).host : 'github.com';
  const frameRef = useRef(null);
  const imgRef = useRef(null);

  // The frame wipes open once, then the screenshot drifts slower than the page (parallax).
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const frame = frameRef.current;
    const ctx = gsap.context(() => {
      gsap.from(frame, {
        clipPath: 'inset(0 0 100% 0 round 14px)',
        duration: 1.1,
        ease: 'power3.inOut',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
      });
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { yPercent: -5, scale: 1.14 },
          {
            yPercent: 5,
            scale: 1.14,
            ease: 'none',
            scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      }
    }, frame);
    return () => ctx.revert();
  }, [broken]);

  return (
    <div ref={frameRef} className="overflow-hidden rounded-card border border-line-strong bg-ink-900 shadow-glass">
      <div className="flex items-center gap-2 border-b border-line bg-ink-800/80 px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </span>
        <span className="ml-2 truncate rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[0.6875rem] text-dim">{host}</span>
      </div>
      {project.image && !broken ? (
        <div className="overflow-hidden">
          <img
            ref={imgRef}
            src={project.image}
            alt={`Screenshot of the ${project.title} live site`}
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
            onError={() => setBroken(true)}
            className="aspect-[16/10] w-full object-cover object-top will-change-transform"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-brand-900/60 to-violet-900/50">
          <span className="font-display text-5xl font-semibold text-gradient">{project.title[0]}</span>
        </div>
      )}
    </div>
  );
}

function Links({ project, size = 'md' }) {
  return (
    <div className="flex flex-wrap gap-3">
      {project.liveUrl && (
        <Button href={project.liveUrl} size={size} icon={ExternalLink} aria-label={`${project.title} live demo (opens in a new tab)`}>
          Live demo
        </Button>
      )}
      {project.githubUrl && (
        <Button
          href={project.githubUrl}
          variant="secondary"
          size={size}
          icon={GithubMark}
          iconPosition="left"
          aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
        >
          GitHub
        </Button>
      )}
    </div>
  );
}

const caseItems = (project) =>
  [
    ['Challenge', project.challenges],
    ['Approach', project.solutions],
    ['Outcome', project.results],
  ].filter(([, text]) => text);

/** Disclosure toggle for a project's case study; state lives in the parent so the panel can sit full-width. */
function CaseToggle({ project, open, onToggle, className = '' }) {
  if (!caseItems(project).length) return null;
  return (
    <button
      type="button"
      id={`case-btn-${project.id}`}
      aria-expanded={open}
      aria-controls={`case-${project.id}`}
      onClick={onToggle}
      className={`group -ml-2 inline-flex min-h-10 items-center gap-2 rounded-control px-2 font-display text-sm font-medium text-brand-300 transition-colors hover:text-cyan-300 ${className}`}
    >
      {open ? 'Hide case study' : 'Read case study'}
      <ChevronDown
        aria-hidden="true"
        className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
      />
    </button>
  );
}

/** Animated (grid-rows) panel; collapsed content is inert so it is skipped by keyboard and screen readers. */
function CasePanel({ project, open, cols = 'md:grid-cols-3', className = '' }) {
  const items = caseItems(project);
  if (!items.length) return null;
  return (
    <div
      id={`case-${project.id}`}
      role="region"
      aria-labelledby={`case-btn-${project.id}`}
      inert={!open}
      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
        open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
      } ${className}`}
    >
      <div className="overflow-hidden">
        <dl className={`grid gap-4 pt-6 ${cols}`}>
          {items.map(([label, text], i) => (
            <div key={label} className="glass gradient-border rounded-card p-5">
              <dt className="eyebrow mb-3 flex items-center gap-3">
                <span className="text-dim">{String(i + 1).padStart(2, '0')}</span>
                <span aria-hidden="true" className="h-px w-6 bg-brand-accent opacity-70" />
                {label}
              </dt>
              <dd className="text-sm leading-relaxed text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** Expanding the panel moves everything below it: let ScrollTrigger re-measure once the animation settles. */
function useCaseToggle() {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    setOpen((o) => !o);
    setTimeout(() => ScrollTrigger.refresh(), 550);
  };
  return [open, toggle];
}

function FeaturedProject({ project, index, flip }) {
  const [open, toggle] = useCaseToggle();
  return (
    <Reveal as="article" className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12" aria-labelledby={`proj-${project.id}`}>
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <TiltCard className="rounded-card">
          <Preview project={project} />
        </TiltCard>
      </div>

      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <p className="eyebrow mb-3 flex items-center gap-3">
          <span className="text-dim">{String(index + 1).padStart(2, '0')}</span>
          <span aria-hidden="true" className="h-px w-8 bg-brand-accent opacity-70" />
          Featured
        </p>
        <h3 id={`proj-${project.id}`} className="text-h2 text-fg">
          {project.title}
        </h3>
        <p className="mt-4 text-lead text-muted">{project.fullDescription}</p>
        <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-2">
          {project.techStack.map((t) => (
            <li key={t}>
              <Badge variant="blue">{t}</Badge>
            </li>
          ))}
        </ul>
        <div className="mt-7">
          <Links project={project} />
        </div>
        <CaseToggle project={project} open={open} onToggle={toggle} className="mt-5" />
      </div>

      <CasePanel project={project} open={open} className="lg:order-3 lg:col-span-12" />
    </Reveal>
  );
}

function OtherProject({ project }) {
  const [open, toggle] = useCaseToggle();
  const primary = project.liveUrl || project.githubUrl;
  return (
    <TiltCard as="article" className="glass gradient-border flex h-full flex-col rounded-card p-6" aria-labelledby={`proj-${project.id}`}>
      <div className="flex items-start justify-between gap-4">
        <h4 id={`proj-${project.id}`} className="font-display text-xl font-semibold text-fg">
          {project.title}
        </h4>
        <a
          href={primary}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} (opens in a new tab)`}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-line text-muted transition-colors hover:border-brand-400/70 hover:text-fg"
        >
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.fullDescription}</p>
      <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-2">
        {project.techStack.map((t) => (
          <li key={t}>
            <Badge>{t}</Badge>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-line pt-5">
        <Links project={project} size="sm" />
        <CaseToggle project={project} open={open} onToggle={toggle} />
      </div>
      <CasePanel project={project} open={open} cols="grid-cols-1" />
    </TiltCard>
  );
}

export default function Projects() {
  const featured = getFeaturedProjects();
  const others = getOtherProjects();

  return (
    <Section id="projects">
      <SectionHeading
        index="05"
        eyebrow="Projects"
        title="Selected work"
        accent="work"
        description="Featured projects are deployed and live. More of my work is on GitHub."
      />

      <div className="space-y-16 md:space-y-24">
        {featured.map((p, i) => (
          <FeaturedProject key={p.id} project={p} index={i} flip={i % 2 === 1} />
        ))}
      </div>

      {others.length > 0 && (
        <div className="mt-20 md:mt-28">
          <Reveal>
            <h3 className="mb-6 flex items-center gap-4 font-display text-xl font-semibold text-fg">
              More projects
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
            </h3>
          </Reveal>
          <Reveal stagger={0.1} className="grid gap-5 md:grid-cols-2">
            {others.map((p) => (
              <div key={p.id} data-reveal>
                <OtherProject project={p} />
              </div>
            ))}
          </Reveal>
        </div>
      )}
    </Section>
  );
}
