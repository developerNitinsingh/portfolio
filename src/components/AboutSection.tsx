import { aboutFacts, aboutParagraphs } from "@/data/siteData";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import portrait from "@/data/npic.jpeg";

function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-white/10 px-6 py-20 sm:px-8 lg:px-14 lg:py-24"
    >
      <SectionHeading index="01" label="About me" title="Who I" accent="Am" />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-0">
        <div className="grid gap-6 md:grid-cols-[minmax(150px,0.7fr)_1.3fr] md:items-start">
          <div className="relative aspect-[4/3] overflow-hidden border border-white/10 md:aspect-[3/4]">
            <Image
              src={portrait}
              alt="Nitin Singh, full stack developer"
              fill
              sizes="(max-width: 767px) 100vw, 25vw"
              className="object-cover grayscale transition duration-500 hover:grayscale-0"
            />
          </div>
          <div className="border-b border-white/10 pb-10 lg:border-b-0 lg:border-r lg:border-white/10 lg:pr-16">
            {aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mb-5 text-sm leading-8 text-white/55 last:mb-0 md:text-[0.95rem]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="lg:pl-16">
          {aboutFacts.map((fact) => (
            <div
              key={fact.label}
              className="flex items-baseline justify-between gap-4 border-b border-white/10 py-4 first:border-t"
            >
              <span className="text-[0.58rem] uppercase tracking-[0.32em] text-white/30">
                {fact.label}
              </span>
              <span
                className={`text-right text-sm ${fact.accent ? "text-emerald-400" : "text-white"}`}
              >
                {fact.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
