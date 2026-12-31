import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ScrollToTop } from "@/components/common/scroll-to-top";
import { CursorGlow } from "@/components/common/cursor-glow";
import { WorkPromo } from "@/components/common/work-promo";
import { HeroSection } from "@/sections/hero-section";
import { AboutSection } from "@/sections/about-section";
import { ServicesSection } from "@/sections/services-section";
import { ProjectsSection } from "@/sections/projects-section";
import { TechStackSection } from "@/sections/tech-stack-section";
import { HireMeSection } from "@/sections/hire-me-section";

export default function Home() {
  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <CursorGlow />

      <SiteHeader />

      <main id="main-content" className="site-main">
        <HeroSection />
        <WorkPromo />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <TechStackSection />
        <HireMeSection />
      </main>

      <SiteFooter />
      <ScrollToTop />
    </div>
  );
}
