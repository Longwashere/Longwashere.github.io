import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface NavbarProps {
  dark: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  name: string;
}

const NAV_LINKS = [
  { href: '#career', label: 'Career Work' },
  { href: '#projects', label: 'Personal Projects' },
  { href: '#skills', label: 'Stack' },
];

export const Navbar: React.FC<NavbarProps> = ({
  dark,
  onToggleTheme,
  onOpenResume,
  name,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-stone-200/80 bg-[#fafaf9]/90 backdrop-blur-md dark:border-stone-800/80 dark:bg-[#111113]/90">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-serif-editorial text-lg font-medium tracking-tight text-stone-900 dark:text-stone-100"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/headshot.jpg`}
            alt={name}
            className="h-7 w-7 rounded-full border border-stone-200 object-cover dark:border-stone-700"
          />
          <span>{name}</span>
        </a>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 sm:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-stone-600 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenResume}
              className="text-sm font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 transition-colors hover:decoration-stone-900 dark:text-stone-100 dark:decoration-stone-700 dark:hover:decoration-stone-200"
            >
              Resume
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="text-sm font-medium text-stone-800 underline decoration-stone-300 underline-offset-4 sm:hidden dark:text-stone-200 dark:decoration-stone-700"
            >
              Resume
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-stone-500 transition-colors hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-stone-600 transition-colors hover:bg-stone-200/70 sm:hidden dark:text-stone-400 dark:hover:bg-stone-800"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-stone-200 bg-[#fafaf9] px-5 py-3 sm:hidden dark:border-stone-800 dark:bg-[#111113]"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-sm text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-stone-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
