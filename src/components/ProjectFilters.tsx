import { projectFilters } from "@/data/siteData";

type ProjectFilter = (typeof projectFilters)[number]["key"];

function ProjectFilters({
  activeFilter,
  onChange,
  count,
}: {
  activeFilter: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
  count: number;
}) {
  return (
    <section className="sticky top-[73px] z-40 flex items-center overflow-x-auto border-b border-white/10 bg-[rgba(8,9,10,0.92)] backdrop-blur-xl">
      <div className="border-r border-white/10 px-7 py-5 text-[0.58rem] uppercase tracking-[0.32em] text-white/25">
        Filter by
      </div>
      {projectFilters.map((filter) => (
        <button
          key={filter.key}
          type="button"
          onClick={() => onChange(filter.key)}
          className={`border-r border-white/5 px-6 py-5 text-[0.58rem] uppercase tracking-[0.28em] transition ${activeFilter === filter.key ? "bg-[rgba(200,241,53,0.08)] text-[var(--color-acid)]" : "text-white/40 hover:text-[var(--color-acid)]"}`}
        >
          {filter.label}
        </button>
      ))}
      <div className="ml-auto border-l border-white/10 px-7 py-5 text-[0.58rem] uppercase tracking-[0.32em] text-white/25">
        {count} projects
      </div>
    </section>
  );
}

export default ProjectFilters;
