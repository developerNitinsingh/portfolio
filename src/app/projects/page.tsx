"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import ProjectFilters from "@/components/ProjectFilters";
import { allProjects, projectFilters } from "@/data/siteData";

type ProjectFilter = (typeof projectFilters)[number]["key"];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const visibleProjects = useMemo(
    () =>
      activeFilter === "all"
        ? allProjects
        : allProjects.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  return (
    <>
      <section className="grid gap-10 border-b border-white/10 px-6 py-24 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end lg:px-14 lg:py-36">
        <div>
          <div className="mb-5 flex items-center gap-3 text-[0.58rem] uppercase tracking-[0.35em] text-white/35">
            <span className="h-px w-6 bg-[var(--color-acid)]" />
            All Projects
          </div>
          <h1 className="font-display text-[4.8rem] leading-[0.84] tracking-[0.02em] text-white sm:text-[6.5rem] lg:text-[8.5rem]">
            EVERY
            <br />
            <span className="text-[var(--color-acid)]">BUILD.</span>
          </h1>
        </div>
        <div className="max-w-sm text-left lg:text-right">
          <div className="font-display text-8xl leading-none text-white/8">
            {String(allProjects.length).padStart(2, "0")}
          </div>
          <p className="font-serif text-lg italic leading-8 text-white/40">
            Full-stack and frontend projects, with live demos and technology
            details.
          </p>
        </div>
      </section>
      <ProjectFilters
        activeFilter={activeFilter}
        onChange={(filter: ProjectFilter) => setActiveFilter(filter)}
        count={visibleProjects.length}
      />
      <section className="px-6 py-14 sm:px-8 lg:px-14 lg:py-20">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={`${project.title}-${project.year}`}
              project={project}
            />
          ))}
        </div>
      </section>
    </>
  );
}
