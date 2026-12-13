import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
  Youtube,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { isExternalUrl } from '../utils/links';

export default function Hero() {
  const { personal, terminalSnippet } = portfolioData;
  const hasLinkedin = isExternalUrl(personal.linkedin);
  const hasYoutube = isExternalUrl(personal.youtube);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200/70 bg-grid-pattern dark:border-zinc-800/60"
    >
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/15 via-emerald-500/10 to-indigo-500/15 blur-3xl dark:from-indigo-500/20 dark:via-emerald-500/10 dark:to-indigo-500/15"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-28">
        {/* Left column */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {personal.statusBadge}
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
            {personal.name}
          </h1>

          <p className="mt-4 bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-500 bg-clip-text text-lg font-semibold text-transparent dark:from-indigo-400 dark:via-sky-300 dark:to-emerald-400 sm:text-xl">
            {personal.headline}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            {personal.valueProposition}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white/80 px-5 py-3 text-sm font-semibold text-zinc-800 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-indigo-500/50 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-indigo-400/50 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </div>

          {/* Social & Location bar */}
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
            <div className="flex items-center gap-2">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-400/50 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>

              <a
                href={hasLinkedin ? personal.linkedin : '#contact'}
                target={hasLinkedin ? '_blank' : undefined}
                rel={hasLinkedin ? 'noopener noreferrer' : undefined}
                aria-label="LinkedIn Profile"
                title={hasLinkedin ? 'LinkedIn' : 'Set LinkedIn URL in src/data/portfolioData.js'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-400/50 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a
                href={hasYoutube ? personal.youtube : '#education'}
                target={hasYoutube ? '_blank' : undefined}
                rel={hasYoutube ? 'noopener noreferrer' : undefined}
                aria-label="YouTube Telugu Java Tutorials"
                title={hasYoutube ? 'YouTube Channel' : 'Set YouTube URL in src/data/portfolioData.js'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>

            <span className="hidden h-4 w-px bg-zinc-300 dark:bg-zinc-800 sm:inline-block" />

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-emerald-500" />
              {personal.location}
            </span>
          </div>
        </div>

        {/* Right column: Animated Developer Code / Terminal Card */}
        <div className="lg:col-span-5">
          <div className="animate-float rounded-2xl border border-zinc-200/90 bg-zinc-950 p-1 shadow-2xl shadow-indigo-500/10 dark:border-zinc-800">
            {/* Terminal window bar */}
            <div className="flex items-center justify-between rounded-t-xl border-b border-zinc-800/90 bg-zinc-900/80 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                {terminalSnippet.filename}
              </span>
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
                JAVA 21
              </span>
            </div>

            {/* Code content */}
            <div className="overflow-x-auto p-5 font-mono text-xs leading-6 sm:text-[13px]">
              {terminalSnippet.lines.map((line, index) => (
                <div key={index} className="flex gap-4">
                  <span className="select-none text-zinc-600">{index + 1}</span>
                  <span
                    className={
                      line.type === 'comment'
                        ? 'text-zinc-500'
                        : line.type === 'string'
                          ? 'text-emerald-400'
                          : 'text-zinc-200'
                    }
                  >
                    {line.text}
                  </span>
                </div>
              ))}

              {/* Terminal execution line */}
              <div className="mt-5 rounded-xl border border-zinc-800/90 bg-zinc-900/70 p-3.5">
                <div className="flex items-center gap-2 text-zinc-300">
                  <span className="text-emerald-400">$</span>
                  <span>{terminalSnippet.command}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-4 w-2 animate-blink bg-indigo-400"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-zinc-400">
                  <span className="text-indigo-400">[INFO]</span> {terminalSnippet.output}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
