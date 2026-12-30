import { profile } from "@/lib/portfolio";

export function ContactSection() {
  const { email, github, linkedin, resume } = profile;

  return (
    <section className="portfolio-wrap portfolio-section" id="contact" aria-labelledby="contact-heading">
      <h2 className="portfolio-title text-3xl sm:text-4xl" id="contact-heading">Contact</h2>
      {email || github || linkedin || resume ? (
        <div className="mt-5 flex flex-wrap gap-3">
          {email && <a className="portfolio-action portfolio-action-primary" href={`mailto:${email}`}>Email</a>}
          {github && <a className="portfolio-action" href={github}>GitHub</a>}
          {linkedin && <a className="portfolio-action" href={linkedin}>LinkedIn</a>}
          {resume && <a className="portfolio-action" href={resume}>Résumé</a>}
        </div>
      ) : (
        <p className="mt-4">Contact details will be added here.</p>
      )}
    </section>
  );
}
