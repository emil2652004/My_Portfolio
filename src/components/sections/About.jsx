import { BrainCircuit, Code2, Server, Smartphone, MapPin, GraduationCap, Briefcase, Trophy } from 'lucide-react';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { skills, skillCategories } from '../../data/skills';
import { experiences, education, recognitions } from '../../data/experience';
import { Section } from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import ScrollText from '../ui/ScrollText';
import Reveal from '../ui/Reveal';
import Counter from '../ui/Counter';
import Card from '../ui/Card';
import LogoMark from '../ui/LogoMark';

const paragraphs = [
  {
    text: 'I am a passionate developer who loves building web apps that combine clean design with smart functionality. I specialize in the MERN stack and Python, often blending them with AI to solve real-world problems.',
  },
  {
    text: "Now working as a Full-Stack Developer at Leopard Tech Labs, I've built scalable Node.js applications, secure REST APIs, and cross-platform Flutter apps. My projects range from AI-powered navigation systems to e-commerce platforms.",
  },
  {
    text: 'Recently won the NASA Space Apps Challenge 2025 (Senior Category), showcasing my passion for solving real-world problems through technology and innovation.',
    highlights: ['NASA Space Apps Challenge 2025'],
  },
];

// Every figure is derived from the data files, so it can never drift from the rest of the site.
const stats = [
  { value: projects.length, label: 'Projects built' },
  { value: skills.length, label: 'Technologies' },
  { value: skillCategories.length, label: 'Skill areas' },
  { value: experiences.length, label: 'Current role' },
];

const focus = [
  {
    icon: Code2,
    title: 'Frontend Development',
    text: 'Building responsive and user-friendly interfaces with React.js and Tailwind CSS. Passionate about creating clean, modern designs that provide great user experiences.',
  },
  {
    icon: Server,
    title: 'Backend Development',
    text: 'Building server-side applications with Node.js and Express. Created hotel booking systems and job portals with secure authentication using JWT and REST APIs.',
  },
  {
    icon: BrainCircuit,
    title: 'Deep Learning & AI',
    text: 'Exploring AI and machine learning with TensorFlow and PyTorch. Built navigation systems using computer vision and semantic segmentation for practical applications.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    text: 'Building cross-platform mobile apps with Flutter. Focused on creating smooth and intuitive experiences for both Android and iOS platforms.',
  },
];

const facts = [
  { icon: MapPin, label: 'Based in', value: profile.location },
  { icon: GraduationCap, label: 'Education', value: `${education[0].degree} (${education[0].level})` },
  { icon: Briefcase, label: 'Experience', value: `${experiences[0].title}, ${experiences[0].company}` },
  { icon: Trophy, label: 'Recognition', value: `${recognitions[0].title} · ${recognitions[0].result}` },
];

export default function About() {
  return (
    <Section id="about">
      <SectionHeading index="01" eyebrow="About" title="IT graduate & Full-Stack Developer" accent={['graduate', 'Full-Stack Developer']} />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* story */}
        <div className="space-y-5 lg:col-span-7">
          {paragraphs.map((p) => (
            <ScrollText key={p.text.slice(0, 24)} text={p.text} highlights={p.highlights} className="text-lead text-fg" />
          ))}

          <Reveal stagger={0.08} className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} data-reveal className="rounded-card border border-line bg-white/[0.025] px-4 py-4">
                <p className="font-display text-3xl font-semibold tracking-tight">
                  <Counter to={s.value} delay={i * 0.12} className="text-gradient" />
                </p>
                <p className="mt-1 text-xs text-muted">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>

        {/* profile card */}
        <Reveal className="lg:col-span-5">
          <Card padding="lg" className="gradient-border overflow-hidden" data-active="true">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full"
              style={{ background: 'radial-gradient(closest-side, rgba(146,85,255,0.28), transparent)' }}
            />
            <div className="relative flex items-center gap-4">
              <LogoMark className="h-16 w-16 rounded-card shadow-glow-sm" />
              <div>
                <h3 className="text-h3 text-fg">{profile.name}</h3>
                <p className="text-sm text-muted">
                  {profile.role} · {profile.roleSecondary}
                </p>
              </div>
            </div>

            <dl className="relative mt-6 space-y-4 border-t border-line pt-6">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-3">
                  <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  <div>
                    <dt className="font-display text-[0.6875rem] uppercase tracking-[0.14em] text-dim">{label}</dt>
                    <dd className="text-sm text-fg">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>
      </div>

      {/* focus areas */}
      <Reveal stagger={0.08} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {focus.map(({ icon: Icon, title, text }) => (
          <Card key={title} data-reveal interactive padding="md" className="group">
            <Icon aria-hidden="true" className="mb-4 h-6 w-6 text-brand-400 transition-colors group-hover:text-cyan-300" strokeWidth={1.6} />
            <h3 className="mb-2 font-display text-base font-semibold text-fg">{title}</h3>
            <p className="text-sm leading-relaxed text-muted">{text}</p>
          </Card>
        ))}
      </Reveal>
    </Section>
  );
}
