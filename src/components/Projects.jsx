import { useMemo, useState } from 'react';
import { ExternalLink, FolderGit2, Github, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { isExternalUrl } from '../utils/links';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const { projects } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, isVisible } = useReveal();

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section
      id="projects"
      ref={ref}
      className={`reveal-section border-t border-zinc-200/70 dark:border-zinc-800/60 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Work"
            title="Selected Projects"
            description="Practical applications spanning competitive exam platforms, ML-powered diagnostics, and venture prototypes."
          />

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    selected
                      ? 'bg-zinc-900 text-white shadow-sm dark:bg-white dark:text-zinc-950'
                      : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const hasLiveDemo = isExternalUrl(project.liveUrl);
            const hasGithub = isExternalUrl(project.githubUrl);

            return (
              <article
                key={project.id}
                className="glass-card group flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/40 dark:hover:border-indigo-400/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 to-emerald-500/15 text-indigo-600 dark:text-emerald-400">
                      <FolderGit2 className="h-5 w-5" />
                    </div>

                    <span className="rounded-full border border-zinc-200 bg-zinc-100/80 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                      {project.category}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <span className="font-mono text-xs text-indigo-600 dark:text-emerald-400">
                          {project.subtitle}
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.description}
                    </p>

                    {project.impact && (
                      <p className="mt-3 inline-flex items-start gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{project.impact}</span>
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-zinc-200/90 bg-zinc-50 px-2 py-1 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/90 dark:text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="mt-6 flex items-center gap-3 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
                  {hasLiveDemo ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  ) : (
                    <span
                      title="Live demo URL not published yet"
                      className="inline-flex flex-1 cursor-default items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-100/70 px-3.5 py-2 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-500"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Local / Repo
                    </span>
                  )}

                  {hasGithub && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-indigo-400/50 dark:hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
