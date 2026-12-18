import Link from 'next/link';
import { SITE } from '@/lib/seo';

/** Primer bloque del escenario 3D: el texto a la izquierda, el modelo a la derecha. */
export default function Hero() {
  return (
    <div className="relative min-h-[100svh] flex items-end pointer-events-none">
      <div className="hidden lg:block absolute top-28 left-8 text-[10px] tracking-[0.3em] text-cal/40 [writing-mode:vertical-rl] rotate-180">
        39°28′N · 0°22′W — VALENCIA
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 md:pb-20">
        <div className="max-w-xl">
          <p className="animate-fade-up text-xs uppercase tracking-[0.35em] text-cal/70 mb-6">
            Estudio de arquitectura · {SITE.author.location.city}
          </p>
          <h1
            className="animate-fade-up text-5xl sm:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight"
            style={{ animationDelay: '120ms' }}
          >
            Espacios sobrios,
            <br />
            <span className="font-serif italic text-piedra">llenos de luz.</span>
          </h1>
          <p
            className="animate-fade-up mt-8 max-w-md text-cal/75 leading-relaxed"
            style={{ animationDelay: '240ms' }}
          >
            Proyectamos viviendas, rehabilitaciones e interiores pensados para quienes los habitan,
            el clima mediterráneo y el paso del tiempo.
          </p>
          <div className="animate-fade-up mt-10 flex items-center gap-6 pointer-events-auto" style={{ animationDelay: '360ms' }}>
            <Link
              href="/proyectos"
              className="group inline-flex items-center gap-3 bg-cal text-tinta px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] hover:bg-terracota hover:text-cal transition-colors duration-300"
            >
              Ver proyectos
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            <span className="text-[10px] uppercase tracking-[0.3em] text-cal/50 flex items-center gap-3">
              <span className="w-px h-8 bg-cal/30 overflow-hidden relative">
                <span className="absolute top-0 left-0 w-px h-3 bg-cal animate-bounce" />
              </span>
              Baja para recorrerla
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
