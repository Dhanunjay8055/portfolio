export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      {eyebrow && (
        <p className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-emerald-400" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      )}
    </div>
  );
}
