import { skillGroups } from "@/data/siteData";
import SectionHeading from "@/components/SectionHeading";

function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-white/10 px-6 py-20 sm:px-8 lg:px-14 lg:py-24"
    >
      <SectionHeading
        index="02"
        label="Technical skills"
        title="My"
        accent="Stack"
      />
      <div className="grid gap-px bg-white/10 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title} className="bg-[rgba(8,9,10,0.75)] p-8">
            <h3 className="mb-7 border-b border-white/10 pb-4 font-display text-3xl tracking-[0.04em] text-[var(--color-acid)]">
              {group.title}
            </h3>
            <div>
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-4 border-b border-white/5 py-3"
                >
                  <span className="text-sm text-white/85">{item.name}</span>
                  <div className="w-20 bg-white/10">
                    <div
                      className="h-1 bg-[var(--color-acid)]"
                      style={{ width: `${item.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
