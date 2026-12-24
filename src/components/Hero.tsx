import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiMapPin } from 'react-icons/fi';
import { profile } from '../content';
import ExternalLink from './ExternalLink';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-page">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm text-accent">
          <span className="h-2 w-2 rounded-full bg-accent" />
          {profile.availability}
        </p>

        <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 text-xl font-medium text-white/90 md:text-2xl">{profile.headline}</p>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.intro}</p>

        <p className="mt-6 flex items-center gap-2 text-sm text-muted">
          <FiMapPin aria-hidden /> {profile.location}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-accent px-6 py-3 font-bold text-ink transition hover:bg-white"
          >
            See my work
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-line px-6 py-3 font-bold transition hover:border-accent hover:text-accent"
          >
            Get in touch
          </a>
          <div className="ml-1 flex gap-4">
            <ExternalLink href={profile.github} aria-label="GitHub" className="text-muted transition hover:text-accent">
              <FaGithub size={24} />
            </ExternalLink>
            <ExternalLink href={profile.linkedin} aria-label="LinkedIn" className="text-muted transition hover:text-accent">
              <FaLinkedin size={24} />
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
