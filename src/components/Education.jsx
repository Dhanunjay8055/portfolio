import { Award, GraduationCap, Youtube } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { isExternalUrl } from '../utils/links';
import SectionHeading from './SectionHeading';

export default function Education() {
  const { educationTimeline, personal } = portfolioData;
  const { ref, isVisible } = useReveal();
  const hasYoutube = isExternalUrl(personal.youtube);

  return (
    <section
      id="education"
      ref={ref}
      className={`reveal-section border-t border-zinc-200/70 dark:border-zinc-800/60 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Background"
          title="Education & Milestones"
          description="Academic journey in Computer Science & Engineering alongside community teaching in Telugu."
        />

        <div className="relative ml-3 border-l border-zinc-200 pl-8 dark:border-zinc-800 sm:ml-4 sm:pl-10">
          {educationTimeline.map((item) => {
            const isCommunity = item.type === 'Community / Content';
            const Icon = isCommunity
              ? Youtube
              : item.id === 'diploma'
                ? Award
                : GraduationCap;

            return (
              <div key={item.id} className="relative pb-10 last:pb-0">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.85rem] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-indigo-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-emerald-400 sm:-left-[3.35rem]"
                >
                  <Icon className="h-4 w-4" />
                </span>

                <div className="glass-card rounded-2xl p-6 transition-all duration-200 hover:border-indigo-500/40 dark:hover:border-indigo-400/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-indigo-500/10 px-3 py-1 font-mono text-xs font-semibold text-indigo-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                      {item.period}
                    </span>
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-zinc-900 dark:text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {item.institution}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>

                  {isCommunity && hasYoutube && (
                    <a
                      href={personal.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-500 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      <Youtube className="h-4 w-4" />
                      Watch Telugu Java Tutorials
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
