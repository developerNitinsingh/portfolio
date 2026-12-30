import type { allProjects } from "@/data/siteData";

type Project = (typeof allProjects)[number];
type ProjectAccent = Project["accent"];

function ProjectCard({ project }: { project: Project }) {
  const badgeStyles = {
    fullstack:
      "border-[rgba(200,241,53,0.25)] bg-[rgba(200,241,53,0.08)] text-[var(--color-acid)]",
    frontend:
      "border-[rgba(59,130,246,0.25)] bg-[rgba(59,130,246,0.08)] text-sky-300",
  } satisfies Record<ProjectAccent, string>;

  return (
    <a
      href={project.href}
      target={project.dummy ? undefined : "_blank"}
      rel={project.dummy ? undefined : "noreferrer"}
      className="group flex flex-col overflow-hidden border border-white/10 bg-[rgba(10,12,14,0.82)] transition hover:-translate-y-1 hover:border-[rgba(200,241,53,0.32)]"
    >
      <div className={`overflow-hidden bg-gradient-to-br ${project.gradient}`}>
        <div className="flex h-52 items-center justify-center font-display text-6xl tracking-[0.08em] text-white/85 transition duration-500 group-hover:scale-105">
          {project.year}
        </div>
      </div>
      <div className="flex flex-1 flex-col border-t border-white/10 p-6">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex w-fit border px-3 py-1 text-[0.54rem] uppercase tracking-[0.24em] ${badgeStyles[project.accent]}`}
          >
            {project.categoryLabel}
          </span>
          {project.dummy && (
            <span className="inline-flex w-fit border border-amber-300/35 bg-amber-400/10 px-3 py-1 text-[0.54rem] uppercase tracking-[0.24em] text-amber-200">
              Dummy
            </span>
          )}
        </div>
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="font-display text-3xl leading-none tracking-[0.04em] text-white">
            {project.title}
          </h3>
          <span className="text-lg text-white/25 transition group-hover:text-[var(--color-acid)]">
            /
          </span>
        </div>
        <p className="mb-6 flex-1 text-sm leading-7 text-white/50">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 border-t border-white/5 pt-4">
          {project.tech.map((tag) => (
            <span
              key={tag}
              className="border border-white/10 px-3 py-1 text-[0.54rem] uppercase tracking-[0.2em] text-white/55"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

export default ProjectCard;
