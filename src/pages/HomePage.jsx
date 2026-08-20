import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import FeaturedProjects from "../components/FeaturedProjects";
import FeedbackSection from "../components/FeedbackSection";
import HeroSection from "../components/HeroSection";
import MarqueeStrip from "../components/MarqueeStrip";
import SkillsSection from "../components/SkillsSection";

function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const section = params.get("section");
    if (section) {
      window.setTimeout(() => {
        const target = document.getElementById(section);
        if (target)
          target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.search]);

  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <AboutSection />
      <SkillsSection />
      <FeaturedProjects />
      <ContactSection />
      <FeedbackSection />
    </>
  );
}

export default HomePage;
