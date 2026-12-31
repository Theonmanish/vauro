import type { ReactNode } from "react";
import { SITE_CONFIG } from "@/config/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import type { SectionKey } from "@/types/site";

function renderSection(sectionKey: SectionKey): ReactNode {
  switch (sectionKey) {
    case "hero":
      return <Hero key="hero" />;
    case "about":
      return <About key="about" />;
    case "services":
      return <Services key="services" />;
    case "portfolio":
      return <Portfolio key="portfolio" />;
    case "testimonials":
      return <Testimonials key="testimonials" />;
    case "contact":
      return <Contact key="contact" />;
    default:
      return null;
  }
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--vauro-bg)]">
      <Navbar />
      <main id="main-content" className="flex-1">
        {SITE_CONFIG.sectionOrder.map((sectionKey) =>
          renderSection(sectionKey)
        )}
      </main>
      <Footer />
    </div>
  );
}
