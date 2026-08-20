import { Link } from "react-router-dom";
import { heroStats } from "../data/siteData";

function HeroSection() {
  return (
    <section id="hero" className="border-b border-white/10">
      <div className="grid min-h-[calc(100vh-73px)] md:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex flex-col justify-between border-b border-white/10 px-6 py-12 sm:px-8 md:border-b-0 md:border-r md:border-white/10 md:px-14 md:py-16">
          <div>
            <div className="mb-7 flex items-center gap-3 text-[0.58rem] uppercase tracking-[0.35em] text-white/35">
              <span className="h-px w-7 bg-[var(--color-acid)]" />
              Full Stack Developer . Based in India
            </div>
            <h1 className="font-display text-[4.8rem] leading-[0.84] tracking-[0.02em] text-white sm:text-[6.5rem] lg:text-[8.8rem]">
              NITIN
              <br />
              <span className="text-[var(--color-acid)]">SINGH</span>
            </h1>
            <p className="mt-6 max-w-2xl font-serif text-xl italic leading-8 text-white/50 sm:text-2xl">
              Building fast, scalable, and beautiful web products from frontend
              polish to backend delivery.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center bg-[var(--color-acid)] px-7 py-3 font-display text-2xl tracking-[0.05em] text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:bg-[var(--color-acid-dim)]"
              >
                View Work
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center justify-center border border-white/20 px-6 py-3 text-[0.58rem] uppercase tracking-[0.28em] text-white/55 transition hover:border-[var(--color-acid)] hover:text-[var(--color-acid)]"
              >
                Get in touch
              </a>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-4 text-[0.58rem] uppercase tracking-[0.28em] text-white/30">
            <span>Available for freelance and full-time work</span>
            <span>Remote friendly collaboration</span>
          </div>
        </div>
        <div className="hidden md:flex md:flex-col">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-1 flex-col justify-center border-b border-white/10 px-8 py-7 last:border-b-0"
            >
              <div className="font-display text-7xl leading-none text-white">
                {stat.value}
              </div>
              <div className="mt-2 text-[0.58rem] uppercase tracking-[0.32em] text-white/30">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
