import { Building2 } from 'lucide-react';
import { companyProjects } from '../../data/companyProjects';
import { experiences } from '../../data/experience';
import { Section } from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Badge from '../ui/Badge';
import Card from '../ui/Card';

export default function CompanyProjects() {
  if (!companyProjects.length) return null;

  return (
    <Section id="company-projects">
      <SectionHeading
        index="04"
        eyebrow="Company Projects"
        title={`Built at ${experiences[0].company}`}
        accent={experiences[0].company}
      />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {companyProjects.map((p) => (
          <li key={p.id}>
            <Card padding="lg" className="h-full">
              <Building2 aria-hidden="true" className="h-5 w-5 text-cyan-400" />
              <h3 className="mt-4 text-h3 text-fg">{p.name}</h3>
              {p.role && <p className="mt-1 font-display text-sm text-brand-300">{p.role}</p>}
              {p.description && <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>}
              {p.tech?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                  {p.tech.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
