import Link from "next/link";
import { portfolioName } from "@/lib/portfolio";

export function CyberHeader({ current }: { current: "home" | "about" }) {
  return (
    <>
      <a className="portfolio-skip" href="#main-content">Skip to content</a>
      <header className="portfolio-header">
        <div className="portfolio-wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
          <Link
            aria-current={current === "home" ? "page" : undefined}
            className="portfolio-brand"
            href="/"
          >
            <span aria-hidden="true">&gt;_</span> {portfolioName}
          </Link>
          <nav aria-label="Main navigation" className="portfolio-nav">
            <Link href={current === "home" ? "#projects" : "/#projects"}>Projects</Link>
            <Link href="/about" aria-current={current === "about" ? "page" : undefined}>About</Link>
            <Link href={current === "home" ? "#contact" : "/#contact"}>Contact</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
