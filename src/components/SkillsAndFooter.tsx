import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { ContactInfo, SkillGroup } from '../lib/parseProfile';

interface SkillsAndFooterProps {
  skills: SkillGroup[];
  contact: ContactInfo;
  onOpenResume: () => void;
}

export const SkillsAndFooter: React.FC<SkillsAndFooterProps> = ({
  skills,
  contact,
  onOpenResume,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <>
      <section
        id="skills"
        className="mx-auto max-w-5xl border-t border-stone-200/90 px-5 py-12 sm:px-6 sm:py-14 dark:border-stone-800/90"
      >
        <h2 className="font-serif-editorial text-2xl font-medium tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
          Technical Stack
        </h2>

        <dl className="mt-5 divide-y divide-stone-200/70 dark:divide-stone-800/70">
          {skills.map((group) => (
            <div
              key={group.category}
              className="grid gap-1.5 py-3 sm:grid-cols-[200px_1fr] sm:gap-6"
            >
              <dt className="text-xs font-medium uppercase tracking-wider text-stone-500 sm:pt-0.5 dark:text-stone-400">
                {group.category}
              </dt>
              <dd className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                {group.items.join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="mx-auto max-w-5xl border-t border-stone-200/90 px-5 py-8 sm:px-6 dark:border-stone-800/90">
        <div className="flex flex-col justify-between gap-4 text-sm sm:flex-row sm:items-center">
          <div className="text-stone-500 dark:text-stone-400">
            <span className="font-medium text-stone-900 dark:text-stone-100">{contact.name}</span>
            {' · '}
            {contact.location}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-stone-600 dark:text-stone-400">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 hover:text-stone-950 dark:hover:text-stone-100"
            >
              <span>{copied ? 'Copied email' : contact.email}</span>
              {copied ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3 w-3 opacity-60" />
              )}
            </button>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-stone-950 dark:hover:text-stone-100"
            >
              LinkedIn
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-stone-950 dark:hover:text-stone-100"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="hover:text-stone-950 dark:hover:text-stone-100"
            >
              Resume
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
