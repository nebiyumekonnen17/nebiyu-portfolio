import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, Cloud, Database, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { credentials } from "@/data/credentials";
import { siteConfig } from "@/lib/config";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CredentialCard } from "@/components/credentials/CredentialCard";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

const selected = ["degissnap", "girar-pos", "fsss-limat-pos", "naep"];
const expertise = [
  { title: "Software engineering", icon: Code2, skills: ["Java", "React", "TypeScript", "Next.js", "Node.js"] },
  { title: "Cloud & infrastructure", icon: Cloud, skills: ["AWS", "Deployment", "Authentication", "Cloud architecture"] },
  { title: "Data & systems", icon: Database, skills: ["PostgreSQL", "MySQL", "APIs", "System design"] },
];

export function PortfolioHome() {
  const featured = selected.map(slug => projects.find(p => p.slug === slug)).filter((p): p is (typeof projects)[number] => Boolean(p));
  return (
    <>
      <section className="portfolio-hero">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <div>
            {profile.openToOpportunities && <p className="mb-5 inline-flex items-center gap-2 text-sm text-fg-muted"><span className="h-2 w-2 rounded-full bg-status-production" />Open to opportunities</p>}
            <p className="portfolio-eyebrow mb-4">{profile.name}</p>
            <h1 className="portfolio-display">Building software<br className="hidden sm:block" /> with purpose.</h1>
            <p className="mt-5 text-xl font-semibold text-fg">Full Stack Software Engineer &amp; AWS Cloud Builder</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg-muted">I design, build and deploy applications, cloud systems and practical business solutions.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button href="/projects">Explore my work <ArrowRight size={17} /></Button><Button href="/contact" variant="secondary">Let&apos;s connect</Button></div>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-fg-muted">
              <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold"><GithubIcon size={18} /> GitHub</a>
              {siteConfig.linkedin && <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold"><LinkedinIcon size={18} /> LinkedIn</a>}
              {siteConfig.resumeUrl && <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold">Résumé <ArrowUpRight size={15} /></a>}
            </div>
          </div>
          <div className="portfolio-portrait relative mx-auto w-full max-w-[340px] overflow-hidden rounded-2xl border border-border-strong bg-surface aspect-[4/5]">
            <Image src={profile.portrait} alt={profile.name} fill priority sizes="(min-width: 1024px) 340px, 85vw" className="object-cover" />
          </div>
        </Container>
      </section>
      <section className="portfolio-section border-t border-border">
        <Container>
          <div className="portfolio-section-heading"><div><p className="portfolio-eyebrow">01 / Selected work</p><h2>From ideas to real products.</h2><p>Engineering case studies, implementation details and project evidence.</p></div><Link href="/projects" className="portfolio-link">All projects <ArrowUpRight size={16}/></Link></div>
          <div className="grid gap-5 sm:grid-cols-2">{featured.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
        </Container>
      </section>
      <section className="portfolio-section border-t border-border">
        <Container>
          <div className="portfolio-section-heading"><div><p className="portfolio-eyebrow">02 / Expertise</p><h2>Technologies I work with.</h2></div><Link href="/skills" className="portfolio-link">All skills <ArrowUpRight size={16}/></Link></div>
          <div className="grid gap-4 md:grid-cols-3">{expertise.map(group => <article key={group.title} className="rounded-2xl border border-border bg-surface-elevated p-6"><group.icon className="mb-5 text-gold" size={25}/><h3 className="mb-4 text-xl font-bold">{group.title}</h3><div className="flex flex-wrap gap-2">{group.skills.map(skill => <span key={skill} className="rounded-md border border-border px-2.5 py-1 text-sm text-fg-muted">{skill}</span>)}</div></article>)}</div>
        </Container>
      </section>
      <section className="portfolio-section border-t border-border">
        <Container>
          <div className="portfolio-section-heading"><div><p className="portfolio-eyebrow">03 / Professional journey</p><h2>Always building. Always learning.</h2></div><Link href="/about" className="portfolio-link">About me <ArrowUpRight size={16}/></Link></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-border bg-surface p-6"><GraduationCap size={25} className="mb-4 text-gold"/><h3 className="text-xl font-bold">Year Up United</h3><p className="mt-2 text-fg-muted">Software development training · Java and object-oriented programming</p></article>
            <article className="rounded-2xl border border-border bg-surface p-6"><Cloud size={25} className="mb-4 text-gold"/><h3 className="text-xl font-bold">Per Scholas / AWS re/Start</h3><p className="mt-2 text-fg-muted">Completed cloud computing training</p></article>
          </div>
        </Container>
      </section>
      <section className="portfolio-section border-t border-border">
        <Container>
          <div className="portfolio-section-heading"><div><p className="portfolio-eyebrow">04 / Credentials</p><h2>Verified learning.</h2></div><Link href="/credentials" className="portfolio-link">All credentials <ArrowUpRight size={16}/></Link></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{credentials.filter(c => c.featured).slice(0,6).map(c => <CredentialCard key={c.name} credential={c}/>)}</div>
        </Container>
      </section>
      <section className="portfolio-section border-t border-border bg-surface text-center">
        <Container><p className="portfolio-eyebrow mb-3">05 / Contact</p><h2 className="text-3xl font-bold md:text-4xl">Let&apos;s build something meaningful.</h2><p className="mt-4 text-fg-muted">Open to software engineering and cloud opportunities.</p><div className="mt-7"><Button href="/contact">Get in touch <ArrowRight size={17}/></Button></div></Container>
      </section>
    </>
  );
}
