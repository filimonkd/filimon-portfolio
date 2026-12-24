import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const nav = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between px-5 md:px-8">
        <a href="#top" className="text-lg font-bold tracking-tight">
          filimon<span className="text-accent">.</span>kd
        </a>

        <nav className="hidden gap-8 md:flex" aria-label="Main">
          {nav.map(({ href, label }) => (
            <a key={href} href={href} className="text-sm text-muted transition hover:text-white">
              {label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="p-2 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line px-5 pb-4 md:hidden" aria-label="Mobile">
          {nav.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block py-3 text-muted hover:text-white">
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
