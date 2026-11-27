import type { Metadata } from "next";
import Link from "next/link";
import { identity, socialLinks } from "@/lib/identity";
import { fetchProjects, fetchSkills } from "@/lib/api";
import { experience, leadership, education, research, certifications, resumeProjectSlugs } from "@/lib/data/resume";
import { PrintResumeButton } from "@/components/print-resume-button";

export const metadata: Metadata = {
  title: "Resume",
  description: `Research, experience, education, and selected projects for ${identity.name}.`,
};

type ResumeEntry = {
  role: string;
  org: string;
  period: string;
  bullets: string[];
  evidence: string[];
};

function EntrySection({ title, entries, projectTitles }: {
  title: string;
  entries: ResumeEntry[];
  projectTitles: Map<string, string>;
}) {
  return (
    <section className="model-card p-6">
      <h2 className="layer-label"><span className="text-accent">::</span> {title}</h2>
      <ul className="mt-5 space-y-7">
        {entries.map((entry) => (
          <li key={entry.role}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-base text-ink-50">{entry.role}</h3>
              <span className="font-mono text-xs text-ink-300">{entry.period}</span>
            </div>
            <p className="mt-0.5 text-sm text-ink-200">{entry.org}</p>
            <ul className="mt-2.5 space-y-1.5">
              {entry.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2.5 text-sm leading-relaxed text-ink-100">
                  <span aria-hidden className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            {entry.evidence.filter((slug) => projectTitles.has(slug)).length > 0 && (
              <p className="mt-3 flex flex-wrap items-center gap-1.5">
                {entry.evidence.filter((slug) => projectTitles.has(slug)).map((slug) => (
                  <Link key={slug} href={`/projects/${slug}`} className="cursor-pointer rounded-md border border-accent/25 bg-accent/[0.06] px-2 py-0.5 font-mono text-[11px] text-accent-soft transition-colors hover:border-accent/50">
                    {projectTitles.get(slug)}
                  </Link>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function ResumePage() {
  const [skills, projects] = await Promise.all([fetchSkills(), fetchProjects()]);
  const grouped = skills.reduce<Record<string, string[]>>((acc, skill) => {
    (acc[skill.category] ||= []).push(skill.name);
    return acc;
  }, {});
  const projectTitles = new Map(projects.map((project) => [project.slug, project.title]));
  const selectedProjects = resumeProjectSlugs.flatMap((slug) => {
    const project = projects.find((entry) => entry.slug === slug);
    return project ? [project] : [];
  });

  return (
    <div className="resume-page pt-6">
      <header className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="layer-label"><span className="text-accent">::</span> resume</p>
          <h1 className="mt-2 break-words font-display text-[clamp(1.6rem,6vw,2.25rem)] text-ink-50">{identity.name}</h1>
          <p className="mt-1.5 text-sm text-ink-100">{identity.role}</p>
          <p className="mt-1 font-mono text-xs text-ink-300">
            {identity.location} · <a href={`mailto:${identity.email}`} className="link-underline text-accent-soft">{identity.email}</a>
          </p>
        </div>
        <PrintResumeButton />
      </header>

      <p className="mt-6 max-w-4xl text-base leading-relaxed text-ink-200">{identity.tagline}</p>

      <div className="resume-columns mt-8 grid gap-5 md:grid-cols-[1.45fr,1fr]">
        <div className="space-y-5">
          <EntrySection title="professional experience" entries={experience} projectTitles={projectTitles} />
          <EntrySection title="education & thesis" entries={education} projectTitles={projectTitles} />
          <EntrySection title="research" entries={research} projectTitles={projectTitles} />
          <EntrySection title="leadership & community" entries={leadership} projectTitles={projectTitles} />

          <section className="model-card p-6">
            <h2 className="layer-label"><span className="text-accent">::</span> selected projects</h2>
            <ul className="mt-5 space-y-5">
              {selectedProjects.map((project) => (
                <li key={project.slug}>
                  <h3 className="font-display text-base text-ink-50">
                    <Link href={`/projects/${project.slug}`} className="link-underline">{project.title}</Link>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-200">{project.summary}</p>
                  <p className="mt-1 font-mono text-xs text-ink-300">{project.tech_stack}</p>
                  <a href={project.github_url ?? identity.github} target="_blank" rel="noreferrer noopener" className="tap-link mt-1 font-mono text-xs text-accent-soft">View source on GitHub</a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-5">
          <section className="model-card p-6">
            <h2 className="layer-label"><span className="text-accent">::</span> skills</h2>
            <ul className="mt-4 space-y-4">
              {Object.entries(grouped).map(([category, names]) => (
                <li key={category}>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-300">{category}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-100">{names.join(" · ")}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="model-card p-6">
            <h2 className="layer-label"><span className="text-accent">::</span> certifications & competitions</h2>
            <ul className="mt-5 space-y-5">
              {certifications.map((certificate) => (
                <li key={certificate.title}>
                  <h3 className="font-display text-base text-ink-50">{certificate.title}</h3>
                  <p className="mt-1 text-sm text-ink-200">{certificate.issuer}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-300">{certificate.detail}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="model-card p-6">
            <h2 className="layer-label"><span className="text-accent">::</span> links</h2>
            <ul className="mt-4 space-y-2 font-mono text-sm">
              {socialLinks.filter((social) => social.primary || social.key === "researchgate").map((social) => (
                <li key={social.key}><a className="text-ink-100 transition-colors hover:text-accent-soft" href={social.href} target="_blank" rel="noreferrer noopener">{social.label}</a></li>
              ))}
            </ul>
          </section>

          <section className="model-card dot-grid p-6 print:hidden">
            <h2 className="font-display text-base text-ink-50">Have a project in mind?</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-200">Let&rsquo;s talk about computer vision, AI applications, web development, or connected devices.</p>
            <Link href="/contact" className="btn-primary mt-4 w-full cursor-pointer">Get in touch</Link>
          </section>
        </div>
      </div>
    </div>
  );
}
