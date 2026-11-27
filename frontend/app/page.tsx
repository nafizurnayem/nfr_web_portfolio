import Link from "next/link";
import { PortraitHero } from "@/components/portrait-hero";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { SkillMatrix } from "@/components/skill-matrix";
import { fetchProjects, fetchSkills } from "@/lib/api";
import { identity } from "@/lib/identity";

export default async function HomePage() {
  const [projects, skills] = await Promise.all([fetchProjects(), fetchSkills()]);
  const featured = projects.filter(project => project.featured).slice(0, 6);
  const selected = featured.length ? featured : projects.slice(0, 6);
  const skillsByCategory = skills.reduce<Record<string, typeof skills>>((groups, skill) => {
    (groups[skill.category] ||= []).push(skill);
    return groups;
  }, {});
  return (
    <>
      <section className="portfolio-hero">
        <div className="hero-copy">
          <p className="editorial-kicker"><span className="status-dot bg-accent-green" /> Open to opportunities · Dhaka, Bangladesh</p>
          <p className="hero-intro">Hello, I’m Nafiz.</p>
          <h1>Making machines<br />see. <span>Building what<br />comes next.</span></h1>
          <p className="hero-description">Computer vision &amp; machine learning engineer, connecting research with useful software and intelligent devices.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn-primary">Explore my work <span aria-hidden>↗</span></Link>
            <Link href="/contact" className="btn-ghost">Let’s talk <span aria-hidden>→</span></Link>
          </div>
          <div className="hero-affiliations"><span>RESEARCH INTERN <strong>AIRIL</strong></span><span>COMPUTER SCIENCE <strong>AIUB</strong></span></div>
        </div>
        <div className="hero-portrait"><PortraitHero /><div className="portrait-note"><span>01 / THE PERSON BEHIND THE CODE</span><span>Research. Build. Refine.</span></div></div>
      </section>
      <div className="discipline-strip"><span>Computer vision</span><span aria-hidden>✳</span><span>Machine learning</span><span aria-hidden>✳</span><span>Software &amp; IoT</span><span aria-hidden>✳</span><span>Applied research</span></div>
      <Section id="selected-work" eyebrow="01 / Selected work" title="Ideas, put into practice." description="A selection of research and engineering projects. Explore the thinking, implementation, and source behind each one.">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{selected.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
        <Link href="/projects" className="btn-ghost mt-8">Browse all {projects.length} projects ↗</Link>
      </Section>
      <Section id="about" eyebrow="02 / About me" title="Curious by nature. Practical by design.">
        <div className="about-layout">
          <p className="about-lead">I work where intelligent systems meet the real world.</p>
          <div className="space-y-5 text-base leading-relaxed text-ink-200"><p>{identity.tagline}</p><p>My ongoing thesis explores Raspberry Pi-based leaf detection and lightweight crop disease classification. Across software and hardware, I care about clear experiments, readable code, and tools people can use.</p><Link className="tap-link text-accent underline underline-offset-4" href="/resume">More about my experience ↗</Link></div>
        </div>
        <dl className="portfolio-stats">{[[String(projects.length), "Projects built"], [String(skills.length), "Technical skills"], ["AIRIL", "Research internship"], ["AIUB", "Computer science"]].map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </Section>
      <Section eyebrow="03 / Expertise" title="The tools behind the work." description="From training models to shipping interfaces, a toolkit shaped by hands-on projects.">
        <SkillMatrix skillsByCategory={skillsByCategory} orderedCategories={Object.keys(skillsByCategory)} />
      </Section>
      <section className="contact-banner"><p className="editorial-kicker">HAVE SOMETHING IN MIND?</p><h2>Let’s make it happen.</h2><p>Open to internships, research collaborations, and freelance projects.</p><Link href="/contact" className="btn-primary">Start a conversation ↗</Link><a href={`mailto:${identity.email}`} className="contact-banner-email">{identity.email}</a></section>
    </>
  );
}
