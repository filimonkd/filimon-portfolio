import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { earlierWork, projects, type Project } from '../content';
import ExternalLink from './ExternalLink';
import Section from './Section';

function ProjectCard({ name, summary, stack, code, live, status }: Project) {
  return (
    <article className="flex flex-col rounded-xl border border-line bg-panel p-6 transition hover:border-accent/50">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold">{name}</h3>
        {status && (
          <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{status}</span>
        )}
      </div>
      <p className="mb-5 flex-1 leading-relaxed text-muted">{summary}</p>
      <ul className="mb-6 flex flex-wrap gap-2">
        {stack.map((tech) => (
          <li key={tech} className="text-xs font-medium uppercase tracking-wider text-accent/90">
            {tech}
          </li>
        ))}
      </ul>
      <div className="flex gap-5 text-sm font-bold">
        {live && (
          <ExternalLink href={live} className="inline-flex items-center gap-1 hover:text-accent">
            Live demo <FiArrowUpRight aria-hidden />
          </ExternalLink>
        )}
        <ExternalLink href={code} className="inline-flex items-center gap-1 text-muted hover:text-accent">
          <FiGithub aria-hidden /> Code
        </ExternalLink>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>

      <h3 className="mb-5 mt-16 text-lg font-bold">Earlier work</h3>
      <ul className="divide-y divide-line border-y border-line">
        {earlierWork.map(({ name, note, stack, link }) => (
          <li key={name}>
            <ExternalLink
              href={link}
              className="flex flex-col gap-1 py-4 transition hover:text-accent sm:flex-row sm:items-center sm:justify-between"
            >
              <span>
                <span className="font-medium">{name}</span>
                <span className="text-muted">, {note}</span>
              </span>
              <span className="text-sm text-muted">{stack}</span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
