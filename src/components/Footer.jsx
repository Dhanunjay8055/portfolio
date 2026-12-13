import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { brand, navigation, personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200/80 bg-white/60 dark:border-zinc-800/80 dark:bg-zinc-950/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <a
            href="#top"
            className="font-mono text-base font-bold text-zinc-900 dark:text-white"
          >
            {brand.logoText}
            <span className="bg-gradient-to-r from-indigo-500 to-emerald-400 bg-clip-text text-transparent">
              {brand.accentDot}
            </span>
          </a>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            &copy; {currentYear} {personal.name}. Built with React, Vite &amp; Tailwind CSS.
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-5">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-400/50 dark:hover:text-white"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          Back to top
        </button>
      </div>
    </footer>
  );
}
