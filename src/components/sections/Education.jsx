import { Award, GraduationCap, Trophy } from 'lucide-react';
import { certifications, education, recognitions } from '../../data/experience';
import { Section } from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { Timeline, TimelineItem } from '../ui/Timeline';
import Badge from '../ui/Badge';
import Card from '../ui/Card';

function Column({ icon: Icon, title, accent, children }) {
  return (
    <div>
      <h3 className="mb-6 flex items-center gap-3 font-display text-lg font-semibold text-fg">
        <span className="flex h-9 w-9 items-center justify-center rounded-control border border-line bg-white/[0.04]">
          <Icon aria-hidden="true" className={`h-[1.125rem] w-[1.125rem] ${accent}`} strokeWidth={1.7} />
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function Education() {
  const hasCerts = certifications.length > 0;

  return (
    <Section id="education">
      <SectionHeading index="06" eyebrow="Education" title="Learning and recognition" accent="recognition" />

      <div className={`grid gap-12 ${hasCerts ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} lg:gap-14`}>
        <Column icon={GraduationCap} title="Education" accent="text-brand-400">
          <Timeline>
            {education.map((e) => (
              <TimelineItem key={e.id}>
                <Card padding="md">
                  <Badge variant="blue">{e.level}</Badge>
                  <h4 className="mt-3 font-display text-xl font-semibold text-fg">{e.degree}</h4>
                  {e.institution && <p className="mt-1 text-brand-300">{e.institution}</p>}
                  {e.period && <p className="text-sm text-dim">{e.period}</p>}
                  <p className="mt-3 text-sm leading-relaxed text-muted">{e.focus}</p>
                </Card>
              </TimelineItem>
            ))}
          </Timeline>
        </Column>

        <Column icon={Trophy} title="Recognition" accent="text-violet-400">
          <Timeline>
            {recognitions.map((r) => (
              <TimelineItem key={r.id} accent="violet">
                <Card padding="md">
                  <Badge variant="violet" dot>{r.result}</Badge>
                  <h4 className="mt-3 font-display text-xl font-semibold text-fg">{r.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{r.description}</p>
                </Card>
              </TimelineItem>
            ))}
          </Timeline>
        </Column>

        {hasCerts && (
          <Column icon={Award} title="Certifications" accent="text-cyan-400">
            <Timeline>
              {certifications.map((c) => (
                <TimelineItem key={c.name}>
                  <Card padding="md">
                    <h4 className="font-display text-lg font-semibold text-fg">{c.name}</h4>
                    <p className="mt-1 text-sm text-muted">
                      {c.issuer}
                      {c.year ? ` · ${c.year}` : ''}
                    </p>
                  </Card>
                </TimelineItem>
              ))}
            </Timeline>
          </Column>
        )}
      </div>
    </Section>
  );
}
