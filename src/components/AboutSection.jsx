import { aboutFacts, aboutParagraphs } from "../data/siteData";
import SectionHeading from "./SectionHeading";
import image from "../data/5.jpeg";

function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-white/10 px-6 py-20 sm:px-8 lg:px-14 lg:py-24"
    >
      <SectionHeading index="01" label="About me" title="Who I" accent="Am" />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-0">
        <div className="md:flex gap-6 justify-center  ">
          <img
            src={image}
            alt=""
            className=" w-full h-auto md:h-44 md:w-full mb-9 border-acid border-0    grayscale hover:grayscale-0 hover:border-acid hover:border transition-all duration-500  object-cover"
          />

          <div className="border-b border-white/10 pb-10 lg:border-b-0 lg:border-r lg:border-white/10 lg:pr-16 ">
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
