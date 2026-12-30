import type { Metadata } from "next";
import Link from "next/link";
import { CyberHeader } from "@/components/cyber/cyber-header";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: "Background and technical interests in Linux and homelab networking.",
};

export default function AboutPage() {
  return (
    <>
      <CyberHeader current="about" />
      <main id="main-content" tabIndex={-1}>
        <div className="portfolio-wrap py-14 sm:py-20">
          <h1 className="portfolio-title text-5xl sm:text-7xl">
            {profile.name ? `About ${profile.name}` : "About"}
          </h1>
          {profile.location && <p className="portfolio-identity mt-4">{profile.location}</p>}
          <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed">
            <p>
              {profile.bio ||
                "I use Arch Linux and a homelab to practice building and running Linux systems. My projects cover live images, home services, storage, and backups."}
            </p>
          </div>

          <section className="portfolio-section mt-12" id="skills" aria-labelledby="skills-heading">
            <h2 className="portfolio-title text-3xl" id="skills-heading">Technical focus</h2>
            <dl className="mt-6 grid gap-5 sm:grid-cols-3">
              <div>
                <dt className="font-semibold text-white">Linux</dt>
                <dd className="mt-2">Arch Linux, archiso, Bash</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Infrastructure</dt>
                <dd className="mt-2">Self-hosting, networking, backups</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Programming</dt>
                <dd className="mt-2">Java, Python, Git</dd>
              </div>
            </dl>
          </section>

          {profile.education && (
            <section className="portfolio-section" id="education" aria-labelledby="education-heading">
              <h2 className="portfolio-title text-3xl" id="education-heading">Education</h2>
              <p className="mt-4 max-w-prose">{profile.education}</p>
            </section>
          )}

          <Link href="/#projects" className="portfolio-action">View projects</Link>
        </div>
      </main>
    </>
  );
}
