import { experience } from '../content';
import Section from './Section';

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Background" title="Experience">
      <ol className="space-y-12">
        {experience.map(({ role, org, period, points }) => (
          <li key={role} className="grid gap-2 md:grid-cols-[12rem_1fr] md:gap-10">
            <p className="text-sm text-muted md:pt-1">{period}</p>
            <div>
              <h3 className="text-xl font-bold">{role}</h3>
              <p className="mb-3 text-accent">{org}</p>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-line">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
