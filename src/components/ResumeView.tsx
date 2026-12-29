import React from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import type { ProfileData } from '../lib/parseProfile';
import { RichText } from './RichText';

interface ResumeViewProps {
  profile: ProfileData;
  onClose: () => void;
}

export const ResumeView: React.FC<ResumeViewProps> = ({ profile, onClose }) => {
  const { contact, summary, skills, experience, education, projects } = profile;

  return (
    <div className="min-h-screen bg-zinc-100 pb-16 dark:bg-zinc-950">
      {/* Top action bar (hidden when printing) */}
      <div className="no-print sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Paper Sheet */}
      <main className="mx-auto mt-6 max-w-[8.5in] bg-white px-6 py-8 text-zinc-900 shadow-sm sm:rounded-xl sm:px-10 sm:py-10 print:mt-0 print:max-w-none print:rounded-none print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b border-zinc-300 pb-3">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            {contact.name}
          </h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-600">
            {contact.phone && <span>{contact.phone}</span>}
            {contact.email && (
              <>
                <span>·</span>
                <a href={`mailto:${contact.email}`} className="hover:underline">
                  {contact.email}
                </a>
              </>
            )}
            {contact.linkedin && (
              <>
                <span>·</span>
                <a href={contact.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                  {contact.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
                </a>
              </>
            )}
            {contact.github && (
              <>
                <span>·</span>
                <a href={contact.github} target="_blank" rel="noreferrer" className="hover:underline">
                  {contact.github.replace(/^https?:\/\/(www\.)?/, '')}
                </a>
              </>
            )}
          </div>
        </header>

        {/* Summary */}
        <section className="mt-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900">Summary</h2>
          <p className="mt-1 text-[13px] leading-relaxed text-zinc-700">{summary}</p>
        </section>

        {/* Skills */}
        <section className="mt-4">
          <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1 text-[12.5px] leading-snug text-zinc-700">
            {skills.map((group) => (
              <div key={group.category}>
                <span className="font-semibold text-zinc-900">{group.category}: </span>
                <span>{group.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-5">
          <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Experience
          </h2>
          <div className="mt-3 space-y-4">
            {experience.map((exp, idx) => (
              <div key={idx}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-sm font-semibold text-zinc-950">
                    {exp.role}{' '}
                    <span className="font-normal text-zinc-600">
                      · {exp.company} · {exp.location}
                    </span>
                  </div>
                  <div className="font-mono text-xs text-zinc-600">{exp.dates}</div>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[12.5px] leading-snug text-zinc-700">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>
                      <RichText text={h} forceLight />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mt-5">
          <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Selected Projects
          </h2>
          <div className="mt-2.5 space-y-2.5">
            {projects.slice(0, 4).map((p) => (
              <div key={p.id} className="text-[12.5px] leading-snug text-zinc-700">
                <span className="font-semibold text-zinc-950">{p.name}</span>
                {p.liveUrl && (
                  <span className="text-zinc-500">
                    {' '}
                    ({p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')})
                  </span>
                )}
                <span>: {p.oneLiner} </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  [{p.tags.slice(0, 5).join(', ')}]
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-5">
          <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Education
          </h2>
          <div className="mt-2 space-y-1">
            {education.map((ed, i) => (
              <div key={i} className="flex flex-wrap items-baseline justify-between text-[13px]">
                <div>
                  <span className="font-semibold text-zinc-950">{ed.degree}</span>
                  <span className="text-zinc-600">, {ed.school}</span>
                </div>
                <span className="font-mono text-xs text-zinc-600">{ed.dates}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
