import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/data/projects";
import { site } from "@/data/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import TrackedLink from "@/components/TrackedLink";

interface CaseStudyProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `${site.url}/projects/${project.slug}`,
      images: [{ url: project.image }],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <SiteHeader current="project" />
      <main id="main-content" className="site-wrap case-page">
        <section className="site-hero route-hero">
          <div>
            <Link href="/#casos" className="text-action">Volver a los casos</Link>
            <p className="intro-line">{project.category}</p>
            <h1>{project.title}</h1>
            <p className="lede">{project.summary}</p>
            <dl className="case-facts">
              <div><dt>Rol</dt><dd>{project.role}</dd></div>
              <div><dt>Año</dt><dd>{project.duration}</dd></div>
              <div><dt>Tecnologías</dt><dd>{project.technologies.join(" · ")}</dd></div>
            </dl>
            {(project.liveLink || project.githubLink) && (
              <div className="hero-actions">
                {project.liveLink && <a href={project.liveLink} className="site-button">Abrir la demo</a>}
                {project.githubLink && <a href={project.githubLink} className="site-button secondary">Ver el código</a>}
              </div>
            )}
          </div>
        </section>

        {project.shot && (
          <div className="case-shot">
            <Image src={project.shot.src} alt={`Captura de ${project.title}`} width={project.shot.width} height={project.shot.height} sizes="(max-width: 1200px) 100vw, 1200px" priority />
          </div>
        )}

        <section aria-labelledby="results-heading" className="site-section">
          <h2 id="results-heading">Resultados</h2>
          <dl className="case-results">
            {project.results.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="problem-heading" className="site-section case-text">
          <h2 id="problem-heading">El problema</h2>
          <p>{project.problem}</p>
        </section>

        <section aria-labelledby="solution-heading" className="site-section case-text">
          <h2 id="solution-heading">La solución</h2>
          <ul className="dash-list">
            {project.solution.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        {project.learnings && project.learnings.length > 0 && (
          <section aria-labelledby="learnings-heading" className="site-section case-text">
            <h2 id="learnings-heading">Qué aprendí</h2>
            <ul className="dash-list">
              {project.learnings.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        )}

        <section aria-labelledby="cta-heading" className="site-section case-cta">
          <h2 id="cta-heading">¿Necesitas algo parecido?</h2>
          <div className="hero-actions">
            <TrackedLink href={site.whatsapp} event="portfolio_contact" targetName="project" className="site-button">Escribir por WhatsApp</TrackedLink>
            <Link href="/servicios#contact" className="site-button secondary">Ver servicios</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
