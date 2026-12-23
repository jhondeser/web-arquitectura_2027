'use client';

import { useMemo, useState } from 'react';
import { getProjects } from '@/app/data/Projects';
import { useLang } from '@/app/i18n/useLang';
import { getDict } from '@/app/i18n/dict';
import type { ProjectCategory } from '@/app/types/project';
import ProjectCard from '@/app/components/ProjectCard';
import Lightbox from '@/app/components/Lightbox';

type Filter = 'todos' | ProjectCategory;

export default function ProjectsClient() {
  const lang = useLang();
  const t = getDict(lang);
  const projects = useMemo(() => getProjects(lang), [lang]);
  const [filter, setFilter] = useState<Filter>('todos');
  const [active, setActive] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === 'todos' ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects]
  );

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: 'todos', label: t.projects.all, count: projects.length },
    ...(Object.keys(t.categories) as ProjectCategory[]).map((c) => ({
      id: c,
      label: t.categories[c],
      count: projects.filter((p) => p.category === c).length,
    })),
  ];

  return (
    <div className="max-w-7xl mx-auto sm:px-2 lg:px-4">
      <header className="animate-fade-up mb-14 grid lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7">
          <p className="text-xs uppercase tracking-[0.35em] text-terracota mb-4">{t.projects.archive}</p>
          <h1 className="text-5xl md:text-7xl font-light leading-none">
            {t.projects.title} <span className="font-serif italic text-hormigon">{filtered.length}</span>
          </h1>
        </div>
        <p className="lg:col-span-4 lg:col-start-9 text-hormigon leading-relaxed">
          {t.projects.intro}
        </p>
      </header>

      {/* Filtros */}
      <div className="flex flex-wrap gap-2 mb-12 border-b border-tinta/15 pb-6" role="tablist" aria-label={t.projects.filterBy}>
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`px-4 py-2 text-xs uppercase tracking-[0.15em] border transition-colors ${
              filter === f.id
                ? 'bg-tinta text-cal border-tinta'
                : 'border-tinta/20 text-grafito hover:border-tinta'
            }`}
          >
            {f.label} <span className="opacity-50 ml-1">{f.count}</span>
          </button>
        ))}
      </div>

      <div key={filter} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
        {filtered.map((project, i) => (
          <div key={project.slug} className="animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
            <ProjectCard project={project} lang={lang} aspect="aspect-[4/5]" onOpen={() => setActive(i)} />
          </div>
        ))}
      </div>

      {active !== null && (
        <Lightbox items={filtered} activeIndex={active} onClose={() => setActive(null)} onChange={setActive} />
      )}
    </div>
  );
}
