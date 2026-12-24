import { profile } from '../content';
import ExternalLink from './ExternalLink';

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-page flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name} · FK Labs</p>
        <div className="flex gap-6">
          <ExternalLink href={profile.github} className="hover:text-accent">GitHub</ExternalLink>
          <ExternalLink href={profile.linkedin} className="hover:text-accent">LinkedIn</ExternalLink>
        </div>
      </div>
    </footer>
  );
}
