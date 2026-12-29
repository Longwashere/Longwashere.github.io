import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import type { ContactInfo } from '../lib/parseProfile';

interface HeroProps {
  contact: ContactInfo;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ contact, onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section id="top" className="mx-auto max-w-5xl px-5 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-14">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4">
            <img
              src={`${import.meta.env.BASE_URL}images/headshot.jpg`}
              alt={contact.name}
              className="h-16 w-16 shrink-0 rounded-full border border-stone-200 object-cover shadow-xs sm:h-20 sm:w-20 dark:border-stone-800"
            />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Senior &amp; Staff Software Engineer · {contact.location}
              </p>
              <h1 className="font-serif-editorial mt-1 text-3xl font-normal leading-[1.12] tracking-tight text-stone-950 sm:text-5xl dark:text-stone-50">
                {contact.name}
              </h1>
            </div>
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
            9+ years building high-scale web platforms at{' '}
            <span className="font-medium text-stone-900 dark:text-stone-100">Intuit (QuickBooks)</span>{' '}
            and{' '}
            <span className="font-medium text-stone-900 dark:text-stone-100">
              American Eagle Outfitters (AE.com)
            </span>
            , plus shipping independent AI and full-stack products from 0 to 1.
          </p>

          {/* Visual Company Hook Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href="#company-intuit"
              className="inline-flex items-center gap-2 rounded-lg border border-stone-200/90 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 transition-colors hover:border-stone-300 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-200 dark:hover:border-stone-700"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/logos/quickbooks.png`}
                alt="QuickBooks"
                className="h-4 w-4 rounded-xs object-cover"
              />
              <span>Intuit QuickBooks</span>
            </a>

            <a
              href="#company-aeo"
              className="inline-flex items-center gap-2 rounded-lg border border-stone-200/90 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 transition-colors hover:border-stone-300 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-200 dark:hover:border-stone-700"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/logos/ae.png`}
                alt="American Eagle Outfitters"
                className="h-4 w-4 rounded-xs object-cover"
              />
              <span>AE.com &amp; Aerie</span>
            </a>

            <a
              href="#company-advisory"
              className="inline-flex items-center gap-2 rounded-lg border border-stone-200/90 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 transition-colors hover:border-stone-300 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-200 dark:hover:border-stone-700"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/logos/afterhour.png`}
                alt="AfterHour"
                className="h-4 w-4 rounded-xs object-cover"
              />
              <span>AfterHour &amp; Startups</span>
            </a>
          </div>
        </div>

        {/* Direct Links */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm md:justify-end">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 transition-colors hover:decoration-stone-900 dark:text-stone-100 dark:decoration-stone-700 dark:hover:decoration-stone-200"
          >
            <span>{copied ? 'Email copied' : contact.email}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-stone-600 dark:text-stone-300" />
            ) : (
              <Copy className="h-3 w-3 text-stone-400" />
            )}
          </button>

          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-stone-600 underline decoration-stone-300 underline-offset-4 hover:text-stone-950 dark:text-stone-400 dark:decoration-stone-700 dark:hover:text-stone-100"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-stone-400" />
          </a>

          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-stone-600 underline decoration-stone-300 underline-offset-4 hover:text-stone-950 dark:text-stone-400 dark:decoration-stone-700 dark:hover:text-stone-100"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-stone-400" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="text-stone-600 underline decoration-stone-300 underline-offset-4 hover:text-stone-950 dark:text-stone-400 dark:decoration-stone-700 dark:hover:text-stone-100"
          >
            Resume (PDF)
          </button>
        </div>
      </div>
    </section>
  );
};
