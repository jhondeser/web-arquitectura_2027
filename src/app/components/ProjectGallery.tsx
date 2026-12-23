'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { GalleryItem, Project } from '@/app/types/project';
import type { Lang } from '@/app/i18n/config';
import { useLang } from '@/app/i18n/useLang';
import { getDict } from '@/app/i18n/dict';
import ProjectVisual from './ProjectVisual';

interface Props {
  project: Pick<Project, 'title' | 'shape' | 'tone'>;
  items: GalleryItem[];
}

/** Imagen de la galería: foto si hay `src`, dibujo generativo si no. */
function Slide({
  project,
  item,
  lang,
  sizes,
  priority,
  fit,
  className,
}: {
  project: Props['project'];
  item: GalleryItem;
  lang: Lang;
  sizes: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
  className?: string;
}) {
  return (
    <ProjectVisual
      project={{ ...project, image: item.src }}
      view={item.view ?? 'alzado'}
      lang={lang}
      alt={`${project.title} — ${item.caption}`}
      sizes={sizes}
      priority={priority}
      fit={fit}
      className={className}
    />
  );
}

/** Gestos de deslizar en táctil: devuelve handlers de puntero. */
function useSwipe(onPrev: () => void, onNext: () => void) {
  const startX = useRef<number | null>(null);
  return {
    onPointerDown: (e: React.PointerEvent) => {
      if (e.pointerType === 'touch') startX.current = e.clientX;
    },
    onPointerUp: (e: React.PointerEvent) => {
      if (startX.current === null) return;
      const dx = e.clientX - startX.current;
      startX.current = null;
      if (Math.abs(dx) > 50) (dx > 0 ? onPrev : onNext)();
    },
  };
}

const arrowBtn =
  'w-12 h-12 flex items-center justify-center border border-cal/30 bg-tinta/40 backdrop-blur text-cal hover:bg-cal hover:text-tinta transition-colors';

export default function ProjectGallery({ project, items }: Props) {
  const lang = useLang();
  const t = getDict(lang).gallery;
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const total = items.length;

  const go = useCallback((i: number) => setIndex((i + total) % total), [total]);
  const prev = useCallback(() => go(index - 1), [go, index]);
  const next = useCallback(() => go(index + 1), [go, index]);
  const swipe = useSwipe(prev, next);

  // Mantener visible la miniatura activa
  useEffect(() => {
    const thumb = thumbsRef.current?.children[index] as HTMLElement | undefined;
    thumb?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [index]);

  // Teclado y bloqueo de scroll en pantalla completa
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, prev, next]);

  const current = items[index];

  return (
    <div>
      {/* Imagen principal */}
      <div className="group relative aspect-[4/3] md:aspect-[16/9] bg-cal-dark overflow-hidden select-none" {...swipe}>
        {items.map((item, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            aria-hidden={i !== index}
          >
            <Slide lang={lang} project={project} item={item} sizes="(min-width: 1280px) 1200px, 100vw" priority={i === 0} className="w-full h-full" />
          </div>
        ))}

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="absolute inset-0 cursor-zoom-in"
          aria-label={t.fullscreen(current.caption)}
        />

        {total > 1 && (
          <>
            <button type="button" onClick={prev} aria-label={t.prev} className={`${arrowBtn} absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 focus:opacity-100`}>
              ←
            </button>
            <button type="button" onClick={next} aria-label={t.next} className={`${arrowBtn} absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 focus:opacity-100`}>
              →
            </button>
          </>
        )}

        <div className="pointer-events-none absolute bottom-0 inset-x-0 flex items-end justify-between gap-4 p-5 bg-gradient-to-t from-tinta/60 to-transparent text-cal">
          <p className="text-sm">{current.caption}</p>
          <p className="text-[11px] tracking-[0.25em] tabular-nums">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </p>
        </div>
      </div>

      {/* Miniaturas */}
      {total > 1 && (
        <div ref={thumbsRef} className="mt-4 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]">
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={t.view(item.caption)}
              aria-current={i === index}
              className={`relative shrink-0 w-28 md:w-36 aspect-[4/3] overflow-hidden transition-all duration-300 ${
                i === index ? 'ring-2 ring-terracota ring-offset-2 ring-offset-cal' : 'opacity-55 hover:opacity-100'
              }`}
            >
              <Slide lang={lang} project={project} item={item} sizes="144px" className="w-full h-full" />
            </button>
          ))}
        </div>
      )}

      {/* Pantalla completa: en un portal para que ningún `transform` de un padre la recorte */}
      {open &&
        createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.label(project.title)}
          className="fixed inset-0 z-[100] bg-tinta/95 backdrop-blur-sm flex flex-col text-cal animate-fade-up"
          onClick={() => setOpen(false)}
        >
          <div className="flex items-center justify-between px-4 sm:px-8 py-5" onClick={(e) => e.stopPropagation()}>
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-cal/50">
                {index + 1} / {total} · {project.title}
              </p>
              <p className="text-lg font-light mt-1">{current.caption}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="w-10 h-10 border border-cal/20 hover:bg-cal hover:text-tinta transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 min-h-0 px-4 sm:px-24 pb-8" onClick={(e) => e.stopPropagation()} {...swipe}>
            <Slide key={index} lang={lang} project={project} item={current} sizes="100vw" fit="contain" className="w-full h-full animate-fade-up" />
          </div>

          {total > 1 && (
            <>
              <button type="button" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label={t.prev} className={`${arrowBtn} absolute left-2 sm:left-6 top-1/2 -translate-y-1/2`}>
                ←
              </button>
              <button type="button" onClick={(e) => { e.stopPropagation(); next(); }} aria-label={t.next} className={`${arrowBtn} absolute right-2 sm:right-6 top-1/2 -translate-y-1/2`}>
                →
              </button>
            </>
          )}
        </div>,
          document.body
        )}
    </div>
  );
}
