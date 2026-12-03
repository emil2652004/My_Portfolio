import { ArrowRight, Check } from 'lucide-react';
import { experiences } from '../../data/experience';
import { Section } from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { Timeline, TimelineItem } from '../ui/Timeline';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Card from '../ui/Card';

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading index="03" eyebrow="Experience" title="Where I've built things" accent="built" />

      <Timeline>
        {experiences.map((job) => (
          <TimelineItem key={job.id}>
            <Card padding="lg" className="gradient-border" data-active="true">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="blue" dot>{job.type}</Badge>
                {job.period && <span className="text-sm text-dim">{job.period}</span>}
              </div>
              <h3 className="mt-4 text-h3 text-fg">{job.title}</h3>
              <p className="mt-1 font-display text-base text-brand-300">{job.company}</p>

              <ul className="mt-5 grid gap-3 md:grid-cols-3">
                {job.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3 rounded-card border border-line bg-white/[0.025] p-4 text-sm leading-relaxed text-muted">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    {r}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                {job.technologies.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </Card>
          </TimelineItem>
        ))}

        <TimelineItem accent="violet">
          <Card padding="md" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow mb-2 !text-violet-300">Next</p>
              <h3 className="text-h3 text-fg">Let&rsquo;s build the next chapter together</h3>
            </div>
            <Button href="#contact" variant="secondary" icon={ArrowRight} className="shrink-0">
              Get in touch
            </Button>
          </Card>
        </TimelineItem>
      </Timeline>
    </Section>
  );
}
