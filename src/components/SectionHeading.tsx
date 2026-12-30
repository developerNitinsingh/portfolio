function SectionHeading({
  index,
  label,
  title,
  accent,
}: {
  index: string;
  label: string;
  title: string;
  accent: string;
}) {
  return (
    <div className="mb-12 grid gap-6 border-b border-white/10 pb-10 md:grid-cols-[120px_1fr] md:items-end xl:mb-16 xl:grid-cols-[160px_1fr]">
      <div className="hidden font-display text-7xl leading-none text-white/6 md:block xl:text-[5.5rem]">
        {index}
      </div>
      <div>
        <div className="mb-3 flex items-center gap-3 text-[0.58rem] uppercase tracking-[0.35em] text-white/35">
          <span className="h-px w-6 bg-[var(--color-acid)]" />
          {label}
        </div>
        <h2 className="font-display text-5xl leading-[0.9] tracking-[0.03em] text-white sm:text-6xl xl:text-7xl">
          {title} <span className="text-[var(--color-acid)]">{accent}</span>
        </h2>
      </div>
    </div>
  );
}

export default SectionHeading;
