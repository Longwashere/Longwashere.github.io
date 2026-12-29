import React from 'react';
import type { CareerCompany, EducationItem } from '../lib/parseProfile';
import { ImageCarousel } from './ImageCarousel';

interface CareerWorkProps {
  companies: CareerCompany[];
  earlierRoles: {
    company: string;
    role: string;
    location: string;
    dates: string;
    summary: string;
  }[];
  education: EducationItem[];
  onOpenResume: () => void;
}

export const CareerWork: React.FC<CareerWorkProps> = ({
  companies,
  earlierRoles,
  education,
  onOpenResume,
}) => {
  return (
    <section
      id="career"
      className="mx-auto max-w-5xl border-t border-stone-200/90 px-5 py-12 sm:px-6 sm:py-16 dark:border-stone-800/90"
    >
      <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif-editorial text-2xl font-medium tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
            Career Work
          </h2>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            High-level overview of the products I built and led. Full details are in my{' '}
            <button
              type="button"
              onClick={onOpenResume}
              className="font-medium text-stone-700 underline decoration-stone-300 underline-offset-4 hover:text-stone-950 dark:text-stone-300 dark:decoration-stone-700 dark:hover:text-stone-100"
            >
              resume
            </button>
            .
          </p>
        </div>
      </div>

      {/* Company Chapters: Big Product Carousel + High-Level Overview & Stack */}
      <div className="space-y-16">
        {companies.map((comp) => (
          <div key={comp.id} id={`company-${comp.id}`} className="scroll-mt-20 space-y-6">
            {/* Company Title Row */}
            <div className="flex flex-col justify-between gap-2 border-b border-stone-200 pb-3.5 sm:flex-row sm:items-center dark:border-stone-800">
              <div className="flex items-center gap-3">
                {comp.logos && comp.logos.length > 0 && (
                  <div className="flex shrink-0 items-center -space-x-1.5">
                    {comp.logos.map((logo) => (
                      <img
                        key={logo.src}
                        src={`${import.meta.env.BASE_URL}${logo.src}`}
                        alt={logo.alt}
                        className="h-9 w-9 rounded-lg border border-stone-200 bg-white object-cover shadow-xs dark:border-stone-700"
                      />
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <h3 className="text-xl font-semibold tracking-tight text-stone-950 sm:text-2xl dark:text-stone-50">
                    {comp.company}
                  </h3>
                  {comp.product && (
                    <span className="font-serif-editorial text-lg text-stone-500 dark:text-stone-400">
                      {comp.product}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-stone-500 sm:text-sm dark:text-stone-400">
                <span>{comp.role}</span>
                <span>·</span>
                <span className="font-mono text-xs">{comp.dates}</span>
              </div>
            </div>

            {/* Split Editorial Grid: Prominent Visual Carousel (7 cols) + Concise High-Level Overview (5 cols) */}
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {comp.slides && comp.slides.length > 0 && (
                <div className="lg:col-span-7">
                  <ImageCarousel slides={comp.slides} aspectClass="aspect-[16/10]" />
                </div>
              )}

              <div
                className={
                  comp.slides && comp.slides.length > 0
                    ? 'flex flex-col justify-between space-y-5 lg:col-span-5'
                    : 'space-y-5 lg:col-span-12'
                }
              >
                {/* What it is */}
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                    The Product
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-700 sm:text-[15px] dark:text-stone-300">
                    {comp.whatItIs}
                  </p>
                </div>

                {/* What I did (high level) */}
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                    What I Did
                  </h4>
                  <ul className="mt-2 space-y-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {comp.whatIDid.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-stone-400 dark:bg-stone-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="border-t border-stone-200/80 pt-4 dark:border-stone-800/80">
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                    Tech Stack
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {comp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-stone-200/90 bg-white px-2 py-0.5 font-mono text-[11px] text-stone-700 dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Compact Earlier Roles & Education */}
      <div className="mt-14 grid gap-6 border-t border-stone-200/80 pt-8 md:grid-cols-3 dark:border-stone-800/80">
        {earlierRoles.map((role) => (
          <div key={role.company} className="text-xs leading-relaxed">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-semibold text-stone-900 dark:text-stone-100">
                {role.company}
              </span>
              <span className="font-mono text-[11px] text-stone-500">{role.dates}</span>
            </div>
            <div className="text-stone-500 dark:text-stone-400">{role.role}</div>
            <p className="mt-1.5 text-stone-600 dark:text-stone-400">{role.summary}</p>
          </div>
        ))}

        {education.map((ed) => (
          <div key={ed.degree} className="text-xs leading-relaxed">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-semibold text-stone-900 dark:text-stone-100">Education</span>
              <span className="font-mono text-[11px] text-stone-500">{ed.dates}</span>
            </div>
            <div className="mt-0.5 font-medium text-stone-800 dark:text-stone-200">{ed.degree}</div>
            <p className="mt-1 text-stone-600 dark:text-stone-400">{ed.school}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
