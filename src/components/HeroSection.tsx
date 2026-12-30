import Image from "next/image";
import Link from "next/link";
import portrait from "@/data/npic.jpeg";
import { heroStats } from "@/data/siteData";

function HeroSection() {
  return (
    <section id="hero" className="border-b border-white/10">
      <div className="grid min-h-[calc(100svh-73px)] md:grid-cols-[minmax(0,1fr)_minmax(320px,38%)]">
        <div className="flex flex-col justify-between border-b border-white/10 px-6 py-12 sm:px-8 md:border-b-0 md:border-r md:border-white/10 md:px-10 md:py-16 xl:px-14">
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
                href="/projects"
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
          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-[0.58rem] uppercase tracking-[0.24em] text-white/35">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Available for freelance and full-time work
            </span>
            <span>Remote friendly collaboration</span>
          </div>
        </div>
        <div className="relative min-h-[420px] overflow-hidden bg-[#10120e] sm:min-h-[520px] md:min-h-0">
          <Image
            src={portrait}
            alt="Nitin Singh"
            fill
            preload
            sizes="(max-width: 767px) 100vw, 38vw"
            className="object-cover object-center grayscale-[25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(8,9,10,0.92)] via-transparent to-[rgba(8,9,10,0.1)]" />
          <div className="absolute inset-x-0 bottom-0 grid grid-cols-3 border-t border-white/15 bg-[rgba(8,9,10,0.58)] backdrop-blur-md">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="min-w-0 border-r border-white/15 px-3 py-4 last:border-r-0 sm:px-5 sm:py-5"
              >
                <div className="truncate font-display text-xl leading-none text-white sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-[0.48rem] uppercase tracking-[0.2em] text-white/50 sm:text-[0.55rem]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
