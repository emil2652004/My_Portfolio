import { useState } from 'react';
import { AnimatePresence, LazyMotion, domMax, m } from 'framer-motion';
import { BrainCircuit, Webhook } from 'lucide-react';
import { skills, skillCategories } from '../../data/skills';
import { Section } from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

const lucide = { BrainCircuit, Webhook };

// Near-black brand colours (Express, GitHub, OpenJDK, Django…) would vanish on the dark UI.
const isDark = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b < 70;
};

function SkillCard({ skill }) {
  const { icon, name, category } = skill;
  const isBrand = typeof icon === 'object';
  const Generic = !isBrand ? lucide[icon] : null;
  const color = isBrand ? (isDark(icon.hex) ? '#E8EEFF' : `#${icon.hex}`) : '#8FB4FF';

  return (
    <m.li
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group glass gradient-border relative flex items-center gap-4 rounded-card p-4 transition-colors duration-300 hover:bg-ink-700/60"
      style={{ '--skill': color }}
    >
      <span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-control border border-line bg-white/[0.03] transition-[transform,border-color,box-shadow] duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 group-hover:border-[color:var(--skill)] group-hover:shadow-[0_0_18px_-4px_var(--skill)]"
      >
        {isBrand ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill={color}>
            <path d={icon.path} />
          </svg>
        ) : (
          <Generic aria-hidden="true" className="h-6 w-6" style={{ color }} strokeWidth={1.6} />
        )}
      </span>
      <span className="min-w-0">
        <span className="block truncate font-display text-[0.9375rem] font-medium text-fg">{name}</span>
        <span className="block text-xs text-dim">{category}</span>
      </span>
    </m.li>
  );
}

export default function Skills() {
  const [active, setActive] = useState('All');
  const tabs = ['All', ...skillCategories];
  const shown = active === 'All' ? skills : skills.filter((s) => s.category === active);

  return (
    <Section id="skills">
      <SectionHeading
        index="02"
        eyebrow="Skills"
        title="Technologies and tools I work with"
        accent="work with"
        description="Grouped by what I use them for. Pick a group to filter."
      />

      <LazyMotion features={domMax}>
        <Reveal>
          <div role="group" aria-label="Filter skills by category" className="mb-8 flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const isActive = active === tab;
              const count = tab === 'All' ? skills.length : skills.filter((s) => s.category === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(tab)}
                  className={`relative rounded-control px-4 py-2 font-display text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-muted hover:text-fg'
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="skill-tab"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-control bg-brand-fill shadow-glow-sm"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  {!isActive && <span aria-hidden="true" className="absolute inset-0 rounded-control border border-line" />}
                  <span className="relative">
                    {tab} <span className={isActive ? 'text-white/70' : 'text-dim'}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <m.ul layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </AnimatePresence>
        </m.ul>
      </LazyMotion>
    </Section>
  );
}
