import { skillGroups } from '../content';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="What I work with">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map(({ title, items }) => (
          <div key={title} className="rounded-xl border border-line bg-panel p-6">
            <h3 className="mb-4 font-bold">{title}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map((item) => (
                <li key={item} className="rounded-md bg-ink px-2.5 py-1 text-sm text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
