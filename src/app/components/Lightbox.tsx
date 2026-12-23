'use client';

import { useEffect, useCallback } from 'react';
import Link from 'next/link';
import type { Project } from '@/app/types/project';
import { useLang } from '@/app/i18n/useLang';
import { getDict } from '@/app/i18n/dict';
import ProjectVisual from './ProjectVisual';

interface Props {
  items: Project[];
  activeIndex: number;
  onClose: () => void;
  onChange: (index: number) => void;
}

export default function Lightbox({ items, activeIndex, onClose, onChange }: Props) {
  const lang = useLang();
  const t = getDict(lang);
  const item = items[activeIndex];
  const total = items.length;
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < total - 1;

  const goPrev = useCallback(() => {
    if (hasPrev) onChange(activeIndex - 1);
  }, [activeIndex, hasPrev, onChange]);

  const goNext = useCallback(() => {
    if (hasNext) onChange(activeIndex + 1);
  }, [activeIndex, hasNext, onChange]);

  // ESC para cerrar, flechas para navegar
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, goPrev, goNext]);

  // Bloquear scroll del body mientras está abierto
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!item) return null;

  const arrow = 'absolute top-1/2 -translate-y-1/2 w-12 h-12 border border-cal/20 hover:bg-cal hover:text-tinta transition-colors flex items-center justify-center text-cal';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.project.open(item.title)}
      className="fixed inset-0 z-[100] flex flex-col bg-tinta/95 backdrop-blur-sm text-cal animate-fade-up"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 sm:px-8 py-5" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0 flex-1 mr-4">
          <p className="text-[11px] uppercase tracking-[0.25em] text-cal/50 mb-1">
            {activeIndex + 1} / {total} · {t.categories[item.category]}
          </p>
          <h2 className="text-xl sm:text-2xl font-light truncate">{item.title}</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.gallery.close}
          className="shrink-0 w-10 h-10 border border-cal/20 hover:bg-cal hover:text-tinta transition-colors flex items-center justify-center"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="square" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div
        className="flex-1 min-h-0 grid lg:grid-cols-[1fr_340px] gap-8 px-4 sm:px-20 pb-8"
        onClick={(e) => e.stopPropagation()}
      >
        <ProjectVisual
          key={item.slug}
          project={item}
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="w-full h-[45vh] lg:h-full animate-fade-up"
        />
        <div className="flex flex-col justify-end gap-6 overflow-y-auto">
          <p className="text-cal/75 leading-relaxed">{item.summary}</p>
          <dl className="grid grid-cols-2 gap-4 text-sm border-t border-cal/15 pt-6">
            <div><dt className="text-[10px] uppercase tracking-[0.25em] text-cal/40">{t.project.facts.place}</dt><dd>{item.location}</dd></div>
            <div><dt className="text-[10px] uppercase tracking-[0.25em] text-cal/40">{t.project.facts.year}</dt><dd>{item.year}</dd></div>
            <div><dt className="text-[10px] uppercase tracking-[0.25em] text-cal/40">{t.project.facts.area}</dt><dd>{item.area} m²</dd></div>
            <div><dt className="text-[10px] uppercase tracking-[0.25em] text-cal/40">{t.project.facts.status}</dt><dd>{t.status[item.status]}</dd></div>
          </dl>
          <Link
            href={`/${lang}/proyectos/${item.slug}`}
            className="self-start text-xs uppercase tracking-[0.2em] border-b border-cal pb-1 hover:text-terracota hover:border-terracota transition-colors"
          >
            {t.project.seeFull}
          </Link>
        </div>
      </div>

      {hasPrev && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); goPrev(); }}
          aria-label={t.project.prevProject}
          className={`${arrow} left-2 sm:left-4`}
        >
          ←
        </button>
      )}
      {hasNext && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); goNext(); }}
          aria-label={t.project.nextProject}
          className={`${arrow} right-2 sm:right-4 lg:right-[372px]`}
        >
          →
        </button>
      )}
    </div>
  );
}
