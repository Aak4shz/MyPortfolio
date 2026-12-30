import Link from "next/link";
import { CyberHeader } from "@/components/cyber/cyber-header";
import { HeroSection } from "@/components/cyber/hero-section";
import { ProjectsSection } from "@/components/cyber/projects-section";
import { ContactSection } from "@/components/cyber/contact-section";

export default function Home() {
  return (
    <>
      <CyberHeader current="home" />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <footer className="portfolio-wrap border-t border-border py-4 font-mono text-sm">
        <Link className="portfolio-text-link" href="/demo">Interface demos</Link>
      </footer>
    </>
  );
}
