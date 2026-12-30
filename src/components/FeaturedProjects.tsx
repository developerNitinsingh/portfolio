import Link from "next/link";
import { featuredProjects } from "@/data/siteData";
import SectionHeading from "@/components/SectionHeading";

function FeaturedProjects() {
  return (
    <section
      id="work"
      className="border-t border-white/10 px-6 py-20 sm:px-8 lg:px-14 lg:py-24"
    >
      <SectionHeading
        index="03"
        label="Selected work"
        title="Featured"
        accent="Projects"
      />
      <div className="grid gap-4">
        <article className="grid overflow-hidden border border-white/10 bg-[rgba(10,12,14,0.82)] lg:grid-cols-[1.55fr_1fr]">
          <div
            className={`min-h-[320px] border-b border-white/10 bg-gradient-to-br ${featuredProjects[0].gradient} lg:border-b-0 lg:border-r lg:border-white/10`}
          >
            <div className="flex h-full items-center justify-center font-display text-7xl tracking-[0.08em] text-white/85 md:text-8xl">
              {featuredProjects[0].symbol}
            </div>
          </div>
          <div className="flex flex-col justify-between p-8 lg:p-11">
            <div className="font-display text-6xl leading-none text-white/6">
              {featuredProjects[0].id}
            </div>
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <h3 className="font-display text-4xl leading-none tracking-[0.03em] text-white">
                  {featuredProjects[0].title}
                </h3>
                {featuredProjects[0].dummy && (
                  <span className="inline-flex w-fit border border-amber-300/35 bg-amber-400/10 px-3 py-1 text-[0.54rem] uppercase tracking-[0.24em] text-amber-200">
                    Dummy
                  </span>
                )}
              </div>
              <p className="mb-5 text-[0.58rem] uppercase tracking-[0.3em] text-white/35">
                {featuredProjects[0].meta}
              </p>
              <p className="mb-6 max-w-md text-sm leading-7 text-white/50">
                {featuredProjects[0].description}
              </p>
              <div className="mb-7 flex flex-wrap gap-2">
                {featuredProjects[0].tech.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/10 px-3 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-white/55"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={featuredProjects[0].href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center border-b border-[var(--color-acid)] pb-1 text-[0.58rem] uppercase tracking-[0.28em] text-[var(--color-acid)]"
              >
                View project
              </a>
            </div>
          </div>
        </article>
        <div className="grid gap-4 lg:grid-cols-2">
          {featuredProjects.slice(1).map((project) => (
            <article
              key={project.id}
              className="overflow-hidden border border-white/10 bg-[rgba(10,12,14,0.82)] transition hover:border-[rgba(200,241,53,0.35)]"
            >
              <div
                className={`flex h-48 items-center justify-center bg-gradient-to-br ${project.gradient} font-display text-6xl tracking-[0.08em] text-white/85`}
              >
                {project.symbol}
              </div>
              <div className="border-t border-white/10 p-6">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-wrap items-center gap-2"
                  >
                    <h3 className="font-display text-3xl tracking-[0.04em] text-white">
                      {project.title}
                    </h3>
                    {project.dummy && (
                      <span className="inline-flex w-fit border border-amber-300/35 bg-amber-400/10 px-3 py-1 text-[0.54rem] uppercase tracking-[0.24em] text-amber-200">
                        Dummy
                      </span>
                    )}
                  </a>
                  <span className="text-white/30">/</span>
                </div>
                <p className="mb-4 text-[0.58rem] uppercase tracking-[0.26em] text-white/35">
                  {project.meta}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/10 px-3 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-white/55"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-10 flex justify-center border-t border-white/10 pt-10">
        <Link
          href="/projects"
          className="inline-flex items-center justify-center bg-[var(--color-acid)] px-7 py-3 font-display text-2xl tracking-[0.05em] text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:bg-[var(--color-acid-dim)]"
        >
          All Projects
        </Link>
      </div>
    </section>
  );
}

export default FeaturedProjects;
