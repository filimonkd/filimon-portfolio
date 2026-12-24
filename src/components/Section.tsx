import type { ReactNode } from 'react';

type Props = {
  id?: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export default function Section({ id, eyebrow, title, children, className = '' }: Props) {
  return (
    <section id={id} className={`border-t border-line px-5 py-20 md:px-8 md:py-28 ${className}`}>
      <div className="mx-auto max-w-page">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        <h2 className="mb-12 text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
