import { FiAward, FiBookOpen } from 'react-icons/fi';
import { certifications, education } from '../content';
import Section from './Section';

export default function Credentials() {
  return (
    <Section eyebrow="Credentials" title="Certifications & education">
      <ul className="grid gap-6 md:grid-cols-3">
        {certifications.map(({ name, issuer }) => (
          <li key={name} className="rounded-xl border border-line bg-panel p-6">
            <FiAward className="mb-4 text-accent" size={22} aria-hidden />
            <p className="font-bold">{name}</p>
            <p className="mt-1 text-sm text-muted">{issuer}</p>
          </li>
        ))}
        <li className="rounded-xl border border-line bg-panel p-6">
          <FiBookOpen className="mb-4 text-accent" size={22} aria-hidden />
          <p className="font-bold">{education.degree}</p>
          <p className="mt-1 text-sm text-muted">
            {education.school} · {education.period}
          </p>
        </li>
      </ul>
    </Section>
  );
}
