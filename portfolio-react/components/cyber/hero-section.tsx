import Link from "next/link";
import { profile } from "@/lib/portfolio";

export function HeroSection() {
  return (
    <section className="portfolio-hero" aria-labelledby="hero">
      <div className="portfolio-wrap portfolio-hero-content">
        {profile.name && <p className="portfolio-identity">{profile.name}</p>}
        <h1 className="portfolio-title portfolio-hero-title" id="hero">
          Linux systems and self-hosted infrastructure
        </h1>
        <p className="mt-5 max-w-prose text-lg leading-relaxed">
          I build custom Arch Linux images and run services on my own hardware.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="portfolio-action portfolio-action-primary" href="#projects">View projects</a>
          <Link className="portfolio-action" href="/about">About me</Link>
        </div>
      </div>
      <div aria-hidden="true" className="portfolio-signal" />
    </section>
  );
}
