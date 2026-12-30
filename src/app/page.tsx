import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import FeedbackSection from "@/components/FeedbackSection";
import HeroSection from "@/components/HeroSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import SkillsSection from "@/components/SkillsSection";

export default function HomePage() {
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
