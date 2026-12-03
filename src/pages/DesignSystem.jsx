// Dev-only living style guide. Open http://localhost:5173/?design
import { ArrowRight, ArrowUpRight, Terminal } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeading from '../components/ui/SectionHeading';
import { Section } from '../components/ui/Container';

const swatches = {
  Surfaces: [
    ['ink-950', '#04060F'],
    ['ink-900', '#070B18'],
    ['ink-800', '#0B1226'],
    ['ink-700', '#111A33'],
    ['ink-600', '#1A2547'],
  ],
  Accents: [
    ['brand-500', '#367BFF'],
    ['violet-500', '#9255FF'],
    ['cyan-400', '#3DD9FF'],
    ['brand-300', '#8FB4FF'],
    ['violet-300', '#C4A0FF'],
  ],
  Text: [
    ['fg', '#E8EEFF'],
    ['muted', '#9AA7C7'],
    ['dim', '#7886A8'],
  ],
};

export default function DesignSystem() {
  return (
    <>
      <Section id="hero" className="pt-12 md:pt-16">
        <p className="eyebrow mb-4">Design system</p>
        <h1 className="text-display max-w-3xl">
          Dark, precise, <span className="text-gradient">electric</span>.
        </h1>
        <p className="mt-6 max-w-xl text-lead text-muted">
          Tokens and primitives for the portfolio. Everything here is built from the Tailwind config.
        </p>
      </Section>

      <Section id="about" className="!pt-0">
        <SectionHeading index="01" eyebrow="Colour" title="Palette" accent="Palette" />
        <div className="grid gap-6 md:grid-cols-3">
          {Object.entries(swatches).map(([group, items]) => (
            <Card key={group}>
              <h3 className="mb-4 text-sm text-muted">{group}</h3>
              <ul className="space-y-2.5">
                {items.map(([name, hex]) => (
                  <li key={name} className="flex items-center gap-3 text-sm">
                    <span className="h-7 w-7 rounded-md border border-line" style={{ background: hex }} />
                    <span className="text-fg">{name}</span>
                    <span className="ml-auto font-mono text-xs text-dim">{hex}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="skills" className="!pt-0">
        <SectionHeading index="02" eyebrow="Type" title="Space Grotesk and Inter" accent="Inter" />
        <Card className="space-y-4">
          <p className="text-display">Display 600</p>
          <p className="text-h1">Heading one</p>
          <p className="text-h2">Heading two</p>
          <p className="text-h3">Heading three</p>
          <p className="text-lead text-muted">Lead paragraph in Inter, used for section intros and hero copy.</p>
          <p className="text-muted">Body text. Comfortable measure, muted navy-grey, AA contrast on every surface.</p>
          <p className="eyebrow">Eyebrow label</p>
        </Card>
      </Section>

      <Section id="projects" className="!pt-0">
        <SectionHeading index="03" eyebrow="Components" title="Buttons, badges, cards" accent="cards" />
        <div className="space-y-8">
          <div className="flex flex-wrap items-center gap-3">
            <Button icon={ArrowRight}>Primary</Button>
            <Button variant="secondary" icon={Terminal} iconPosition="left">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button size="sm" icon={ArrowUpRight}>Small</Button>
            <Button size="lg" icon={ArrowRight}>Large</Button>
            <Button disabled>Disabled</Button>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge>Neutral</Badge>
            <Badge variant="blue" dot>React</Badge>
            <Badge variant="violet" dot>Deep learning</Badge>
            <Badge variant="cyan" dot>Open to work</Badge>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Card>
              <h3 className="mb-2 text-h3">Static card</h3>
              <p className="text-muted">Glass surface, hairline border, one radius.</p>
            </Card>
            <Card interactive as="a" href="#projects" className="block">
              <h3 className="mb-2 flex items-center justify-between text-h3">
                Interactive card <ArrowUpRight className="h-5 w-5 text-brand-400" aria-hidden="true" />
              </h3>
              <p className="mb-4 text-muted">Hover for the gradient hairline and a 2px lift.</p>
              <div className="flex gap-2">
                <Badge variant="blue">Vite</Badge>
                <Badge variant="violet">Tailwind</Badge>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      <Section id="contact" className="!pt-0">
        <SectionHeading index="04" eyebrow="Layout" title="Scroll to test the nav" accent="nav" description="Section ids match the navbar so the active indicator can be tested." />
      </Section>
    </>
  );
}
