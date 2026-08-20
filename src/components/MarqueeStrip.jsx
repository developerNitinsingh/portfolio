function MarqueeStrip() {
  const items = [
    "FULL STACK DEV",
    "REACT",
    "NEXT.JS",
    "NODE.JS",
    "PYTHON",
    "POSTGRESQL",
    "DOCKER",
    "AWS",
  ];

  return (
    <section
      className="overflow-hidden border-b border-white/10 py-4"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max">
        {[...items, ...items].map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center">
            <span
              className={`px-8 font-display text-4xl tracking-[0.04em] md:px-11 md:text-5xl ${index % 3 === 1 ? "text-[var(--color-acid)]" : "text-transparent stroke-text"}`}
            >
              {item}
            </span>
            <span className="text-3xl text-[var(--color-acid)] md:text-5xl">
              ✦
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MarqueeStrip;
