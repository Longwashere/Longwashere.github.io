import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import type { ProjectItem } from '../lib/parseProfile';
import { RichText } from './RichText';
import { ImageCarousel } from './ImageCarousel';

interface PersonalProjectsProps {
  projects: ProjectItem[];
}

export const PersonalProjects: React.FC<PersonalProjectsProps> = ({ projects }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visualProjects = projects.filter((p) => p.slides && p.slides.length > 0);
  const textProjects = projects.filter((p) => !p.slides || p.slides.length === 0);

  return (
    <section
      id="projects"
      className="mx-auto max-w-5xl border-t border-stone-200/90 px-5 py-12 sm:px-6 sm:py-16 dark:border-stone-800/90"
    >
      <div className="mb-10">
        <h2 className="font-serif-editorial text-2xl font-medium tracking-tight text-stone-950 sm:text-3xl dark:text-stone-50">
          Personal Projects
        </h2>
        <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
          Independent products designed, engineered, and shipped from scratch.
        </p>
      </div>

      {/* Symmetrical 2-Column Visual Showcase */}
      <div className="grid gap-6 md:grid-cols-2">
        {visualProjects.map((project) => {
          const isOpen = !!expanded[project.id];

          return (
            <article
              key={project.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/90 bg-white dark:border-stone-800/90 dark:bg-stone-900/40"
            >
              <div>
                {/* Product Visual Carousel */}
                {project.slides && project.slides.length > 0 && (
                  <div className="p-3 pb-0">
                    <ImageCarousel
                      slides={project.slides}
                      aspectClass="aspect-[16/9]"
                      href={project.liveUrl}
                      showCaptionBar={false}
                    />
                  </div>
                )}

                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-stone-950 dark:text-stone-50">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-1 hover:underline hover:decoration-stone-400 hover:underline-offset-4"
                        >
                          <span>{project.name}</span>
                          <ArrowUpRight className="h-4 w-4 text-stone-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      ) : (
                        project.name
                      )}
                    </h3>

                    <div className="flex items-center gap-3 text-xs">
                      {project.headlineMetric && (
                        <span className="font-mono text-[11px] font-medium text-stone-600 dark:text-stone-300">
                          {project.headlineMetric}
                        </span>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-stone-700 underline decoration-stone-300 underline-offset-4 hover:text-stone-950 dark:text-stone-300 dark:decoration-stone-700 dark:hover:text-stone-100"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {project.oneLiner}
                  </p>

                  {project.highlights.length > 0 && (
                    <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-stone-600 sm:text-[13px] dark:text-stone-400">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-stone-400 dark:bg-stone-500" />
                          <RichText text={h} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Card Footer */}
              <div className="border-t border-stone-200/70 px-5 py-3.5 sm:px-6 dark:border-stone-800/70">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                  <span>{project.tags.join(' · ')}</span>
                  {project.techStack.length > 0 && (
                    <button
                      type="button"
                      onClick={() => toggle(project.id)}
                      className="inline-flex items-center gap-1 font-medium text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-stone-100"
                    >
                      <span>{isOpen ? 'Hide stack' : 'Full stack'}</span>
                      {isOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {isOpen && project.techStack.length > 0 && (
                  <div className="mt-3 space-y-1.5 border-l-2 border-stone-200 pl-3 text-xs text-stone-600 dark:border-stone-800 dark:text-stone-400">
                    {project.techStack.map((row, idx) => (
                      <div key={idx}>
                        {row.label && (
                          <span className="font-medium text-stone-800 dark:text-stone-200">
                            {row.label}:{' '}
                          </span>
                        )}
                        <span>{row.detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Compact Full-Width Venture Cards (e.g. WallStreetDragons LLC) */}
      {textProjects.length > 0 && (
        <div className="mt-6 space-y-4">
          {textProjects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-stone-200/90 bg-white p-5 sm:p-6 dark:border-stone-800/90 dark:bg-stone-900/40"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div className="max-w-xl">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg font-semibold tracking-tight text-stone-950 dark:text-stone-50">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-1 hover:underline hover:decoration-stone-400 hover:underline-offset-4"
                        >
                          <span>{project.name}</span>
                          <ArrowUpRight className="h-4 w-4 text-stone-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      ) : (
                        project.name
                      )}
                    </h3>
                    {project.headlineMetric && (
                      <span className="font-mono text-xs font-medium text-stone-600 dark:text-stone-300">
                        {project.headlineMetric}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {project.oneLiner}
                  </p>
                  <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
                    {project.tags.join(' · ')}
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs leading-relaxed text-stone-600 sm:text-[13px] md:max-w-sm dark:text-stone-400">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-stone-400 dark:bg-stone-500" />
                      <RichText text={h} />
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
