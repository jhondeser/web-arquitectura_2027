'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/app/i18n/useLang';
import { getDict } from '@/app/i18n/dict';

// Three.js solo en el cliente (no tiene sentido renderizarlo en el servidor)
const ChurchScene = dynamic(() => import('./ChurchScene'), {
  ssr: false,
  loading: () => <SceneLoading />,
});

function SceneLoading() {
  const t = getDict(useLang()).hero;
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="text-[10px] uppercase tracking-[0.35em] text-cal/40 animate-pulse">{t.loading}</span>
    </div>
  );
}

/**
 * Bloque con el modelo 3D fijo de fondo. Todo lo que va dentro (Hero, Estudio,
 * Filosofía) hace scroll por encima, y el progreso del scroll gira el modelo.
 */
export default function ScrollStage({ children }: { children: React.ReactNode }) {
  const stageRef = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  // Progreso 0 → 1 mientras el bloque recorre la pantalla
  useEffect(() => {
    const update = () => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0;
      progress.current = p;
      if (barRef.current) barRef.current.style.transform = `scaleY(${p})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Pausa el render 3D cuando el bloque ya no está en pantalla
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: '100px 0px',
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={stageRef} className="relative bg-tinta text-cal">
      {/* Capa fija con el modelo. Se queda pegada arriba mientras dura el bloque y se suelta al terminar. */}
      <div className="sticky top-0 h-[100svh] overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#2b2a27_0%,#1a1917_70%)]" />
        <ChurchScene progress={progress} active={active} />
        {/* Viñeta para que el texto se lea sobre el modelo */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-tinta/70 via-transparent to-tinta/40" />

        {/* Indicador de progreso, como una cota vertical */}
        <div className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 h-40 w-px bg-cal/15">
          <div ref={barRef} className="absolute inset-0 bg-terracota origin-top" style={{ transform: 'scaleY(0)' }} />
        </div>
      </div>

      {/* El margen negativo sube el contenido para que empiece encima de la capa fija */}
      <div className="relative z-10 -mt-[100svh]">{children}</div>
    </section>
  );
}
