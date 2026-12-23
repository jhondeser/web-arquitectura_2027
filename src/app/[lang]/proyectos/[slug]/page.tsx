import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjects, getProject, getProjectSlugs, getGallery } from '@/app/data/Projects';
import { isLang, locales } from '@/app/i18n/config';
import { getDict } from '@/app/i18n/dict';
import ProjectCard from '@/app/components/ProjectCard';
import ProjectGallery from '@/app/components/ProjectGallery';
import ModelViewer from '@/app/components/three/ModelViewer';
import Reveal from '@/app/components/Reveal';

type Params = { params: Promise<{ lang: string; slug: string }> };

/** Se genera cada proyecto en los dos idiomas (el idioma lo pone el layout de [lang]). */
export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const project = getProject(slug, lang);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/${lang}/proyectos/${project.slug}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/proyectos/${project.slug}`])),
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const project = getProject(slug, lang);
  if (!project) notFound();

  const t = getDict(lang);
  const projects = getProjects(lang);
  const gallery = getGallery(project, lang);
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const related = projects.filter((p) => p.category === project.category && p.slug !== project.slug).slice(0, 2);

  const facts = [
    { label: t.project.facts.type, value: t.categories[project.category] },
    { label: t.project.facts.location, value: project.location },
    { label: t.project.facts.year, value: String(project.year) },
    { label: t.project.facts.area, value: `${project.area} m²` },
    { label: t.project.facts.status, value: t.status[project.status] },
  ];

  const sections = [
    { id: 'galeria', label: `${t.project.gallery} · ${gallery.length}` },
    { id: 'memoria', label: t.project.report },
    ...(project.model ? [{ id: 'modelo-3d', label: t.project.model }] : []),
  ];

  return (
    <main className="min-h-screen pt-28">
      {/* Cabecera */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${lang}/proyectos`}
          className="animate-fade-up inline-block text-xs uppercase tracking-[0.2em] text-hormigon hover:text-terracota transition-colors mb-10"
        >
          {t.project.back}
        </Link>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <p className="animate-fade-up text-xs uppercase tracking-[0.35em] text-terracota mb-4">
              {t.categories[project.category]} · {project.year}
            </p>
            <h1 className="animate-fade-up text-5xl md:text-8xl font-light leading-none" style={{ animationDelay: '80ms' }}>
              {project.title}
            </h1>
            <p className="animate-fade-up mt-4 font-serif italic text-2xl text-hormigon" style={{ animationDelay: '160ms' }}>
              {project.summary}
            </p>
          </div>

          {/* Índice de la página */}
          <nav aria-label={t.project.sections} className="animate-fade-up flex flex-wrap gap-2" style={{ animationDelay: '240ms' }}>
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] border transition-colors ${
                  s.id === 'modelo-3d'
                    ? 'bg-tinta text-cal border-tinta hover:bg-terracota hover:border-terracota'
                    : 'border-tinta/20 hover:border-tinta'
                }`}
              >
                {s.id === 'modelo-3d' && <span className="mr-2">◆</span>}
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Galería */}
      <section id="galeria" className="animate-fade-up max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 scroll-mt-24" style={{ animationDelay: '300ms' }}>
        <ProjectGallery project={project} items={gallery} />
      </section>

      {/* Memoria */}
      <section id="memoria" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-12 gap-12 scroll-mt-24">
        <Reveal className="lg:col-span-4">
          <dl className="border-t border-tinta/15">
            {facts.map((f) => (
              <div key={f.label} className="flex justify-between gap-4 py-4 border-b border-tinta/15 text-sm">
                <dt className="uppercase tracking-[0.2em] text-[11px] text-hormigon">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal className="lg:col-span-7 lg:col-start-6 space-y-6" delay={120}>
          {project.description.map((paragraph, i) => (
            <p key={i} className={i === 0 ? 'text-xl md:text-2xl font-light leading-relaxed' : 'text-grafito leading-relaxed'}>
              {paragraph}
            </p>
          ))}
        </Reveal>
      </section>

      {/* Modelo 3D */}
      {project.model && (
        <section id="modelo-3d" className="bg-tinta text-cal py-20 md:py-28 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-terracota mb-4">Modelo 3D</p>
                <h2 className="text-4xl md:text-5xl font-light">
                  {t.project.modelTitle} <span className="font-serif italic text-piedra">{t.project.modelTitleAccent}</span>
                </h2>
              </div>
              <p className="max-w-sm text-cal/60 leading-relaxed">
                {t.project.modelIntro}
              </p>
            </Reveal>
            <ModelViewer url={project.model} title={project.title} />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="bg-cal-dark py-20 px-4">
          <div className="max-w-7xl mx-auto sm:px-2 lg:px-4">
            <h2 className="text-xs uppercase tracking-[0.35em] text-terracota mb-10">{t.project.related}</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Link href={`/${lang}/proyectos/${next.slug}`} className="group block bg-tinta text-cal px-4 py-20 border-t border-cal/10">
        <div className="max-w-7xl mx-auto sm:px-2 lg:px-4 flex items-end justify-between gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-cal/50 mb-4">{t.project.next}</p>
            <p className="text-4xl md:text-7xl font-light group-hover:text-terracota transition-colors">{next.title}</p>
          </div>
          <span className="text-4xl md:text-6xl font-light transition-transform duration-500 group-hover:translate-x-3">→</span>
        </div>
      </Link>
    </main>
  );
}
