import { HowItCoolsOverlay } from "@/component/ui/HowItCoolsOverlay";
import { Navbar } from "@/component/sections/Navbar";
import { HeroSection } from "@/component/sections/HeroSection";
import { PhilosophySection } from "@/component/sections/PhilosophySection";
import { PassiveSystemsSection } from "@/component/sections/PassiveSystemsSection";
import { SelectedWorksSection } from "@/component/sections/SelectedWorksSection";
import { AboutSection } from "@/component/sections/AboutSection";
import { FooterSection } from "@/component/sections/FooterSection";

export default function HomePage() {
  return (
    <>
      <HowItCoolsOverlay />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <PhilosophySection />
        <PassiveSystemsSection />
        <SelectedWorksSection />
        <AboutSection />
      </main>
      <FooterSection />
    </>
  );
}
