'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/app/i18n/useLang';
import { getDict } from '@/app/i18n/dict';

const ViewerCanvas = dynamic(() => import('./ViewerCanvas'), { ssr: false });

interface Props {
  url: string;
  title: string;
}

/**
 * Visor 3D interactivo de un proyecto. El modelo solo se descarga cuando
 * el visor está a punto de entrar en pantalla.
 */
export default function ModelViewer({ url, title }: Props) {
  const t = getDict(useLang()).viewer;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onChange = () => setIsFullscreen(document.fullscreenElement === wrapperRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else wrapperRef.current?.requestFullscreen?.();
  };

  const btn =
    'h-10 px-4 border border-cal/20 bg-tinta/60 backdrop-blur text-[10px] uppercase tracking-[0.2em] text-cal/80 hover:bg-cal hover:text-tinta transition-colors';

  return (
    <div
      ref={wrapperRef}
      className={`relative bg-tinta text-cal overflow-hidden ${isFullscreen ? 'w-screen h-screen' : 'aspect-[4/3] md:aspect-[16/9]'}`}
      aria-label={t.region(title)}
      role="region"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#2b2a27_0%,#1a1917_75%)]" />

      {inView && (
        <ViewerCanvas
          url={url}
          labels={{ loading: t.loading, error: t.error }}
          autoRotate={autoRotate}
          resetKey={resetKey}
          onInteract={() => {
            setTouched(true);
            setAutoRotate(false);
          }}
        />
      )}

      {/* Pista de uso, desaparece al primer gesto */}
      <p
        className={`pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-cal/50 transition-opacity duration-700 whitespace-nowrap ${
          touched ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {t.hint}
      </p>

      {/* Controles */}
      <div className="absolute top-4 right-4 flex gap-2">
        <button type="button" className={btn} onClick={() => setAutoRotate((v) => !v)} aria-pressed={autoRotate}>
          {autoRotate ? t.pause : t.rotate}
        </button>
        <button type="button" className={btn} onClick={() => setResetKey((k) => k + 1)}>
          {t.center}
        </button>
        <button type="button" className={btn} onClick={toggleFullscreen} aria-label={isFullscreen ? t.exitFullscreen : t.fullscreen}>
          {isFullscreen ? '✕' : '⤢'}
        </button>
      </div>

      <p className="absolute top-5 left-5 text-[10px] uppercase tracking-[0.3em] text-cal/50">{t.label}</p>
    </div>
  );
}
