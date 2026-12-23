import Link from 'next/link';
import type { Lang } from '@/app/i18n/config';
import { getDict } from '@/app/i18n/dict';
import { getProjects } from '@/app/data/Projects';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';

export default function Portfolio({ lang }: { lang: Lang }) {
  const t = getDict(lang).portfolio;
  const projects = getProjects(lang);
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <section id="proyectos" className="py-24 md:py-32 px-4 scroll-mt-16">
      <div className="max-w-7xl mx-auto sm:px-2 lg:px-4">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-terracota mb-4">{t.label}</p>
            <h2 className="text-4xl md:text-5xl font-light">
              {t.title} <span className="font-serif italic">{t.titleAccent}</span>
            </h2>
          </div>
          <Link
            href={`/${lang}/proyectos`}
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] border-b border-tinta pb-1 hover:text-terracota hover:border-terracota transition-colors self-start md:self-auto"
          >
            {t.all(projects.length)}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </Reveal>

        {/* Rejilla asimétrica tipo revista */}
        <div className="grid md:grid-cols-12 gap-x-8 gap-y-16">
          {featured.map((project, i) => {
            const layout = [
              'md:col-span-7',
              'md:col-span-5 md:mt-24',
              'md:col-span-5',
              'md:col-span-7 md:mt-12',
            ][i];
            const aspect = i % 3 === 0 ? 'aspect-[4/3]' : 'aspect-[4/5]';
            return (
              <Reveal key={project.slug} className={layout} delay={(i % 2) * 120}>
                <ProjectCard project={project} lang={lang} aspect={aspect} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
