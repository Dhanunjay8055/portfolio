import { Code2, Layers, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

const highlightIcons = [Code2, Layers, Sparkles];

export default function About() {
  const { personal, aboutHighlights } = portfolioData;
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal-section mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <SectionHeading
        eyebrow="About Me"
        title="Engineering practical software from backend logic to clean UI"
        description={personal.bio}
      />

      <div className="grid gap-5 md:grid-cols-3">
        {aboutHighlights.map((item, idx) => {
          const Icon = highlightIcons[idx % highlightIcons.length];
          return (
            <div
              key={item.title}
              className="glass-card group rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/40 dark:hover:border-indigo-400/40"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 to-emerald-500/15 text-indigo-600 dark:text-indigo-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
