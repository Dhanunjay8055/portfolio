import { Cpu, Database, Layout, Server } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

const iconMap = {
  Server,
  Layout,
  Database,
  Cpu,
};

const accentStyles = {
  indigo: {
    iconWrap:
      'bg-indigo-500/10 text-indigo-600 ring-1 ring-indigo-500/20 dark:text-indigo-400 dark:ring-indigo-400/20',
    badgeHover:
      'hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300',
    cardHover: 'hover:border-indigo-500/40 dark:hover:border-indigo-400/40',
  },
  emerald: {
    iconWrap:
      'bg-emerald-500/10 text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400 dark:ring-emerald-400/20',
    badgeHover:
      'hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300',
    cardHover: 'hover:border-emerald-500/40 dark:hover:border-emerald-400/40',
  },
};

export default function Skills() {
  const { skillCategories } = portfolioData;
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="skills"
      ref={ref}
      className={`reveal-section border-t border-zinc-200/70 dark:border-zinc-800/60 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills & Core Technologies"
          description="A full-stack toolkit spanning Java & Python backend frameworks, modern React interfaces, relational databases, and computer science fundamentals."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.icon] || Server;
            const styles = accentStyles[category.accent] || accentStyles.indigo;

            return (
              <div
                key={category.id}
                className={`glass-card group rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 ${styles.cardHover}`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${styles.iconWrap}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-300 ${styles.badgeHover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
