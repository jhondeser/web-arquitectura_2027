import { SITE } from '@/lib/seo';
import Reveal from './Reveal';

const stats = [
  { value: '12', label: 'Años de práctica' },
  { value: '80+', label: 'Proyectos entregados' },
  { value: '4', label: 'Premios y menciones' },
];

/** Segundo bloque del escenario 3D: el modelo pasa a la izquierda, el texto a la derecha. */
export default function About() {
  return (
    <div id="estudio" className="min-h-[100svh] flex items-center px-4 py-24 scroll-mt-16">
      <div className="w-full max-w-7xl mx-auto sm:px-2 lg:px-4 flex md:justify-end">
        <div className="md:w-1/2 lg:w-[46%] bg-tinta/60 md:bg-tinta/40 backdrop-blur-md border border-cal/10 p-8 md:p-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.35em] text-terracota mb-4">01 — Estudio</p>
            <h2 className="text-4xl md:text-5xl font-light leading-tight">
              Arquitectura de <span className="font-serif italic text-piedra">lugar</span>, no de catálogo.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-8 text-lg font-light leading-relaxed text-cal/85">
              {SITE.name} es un estudio dirigido por {SITE.author.name}, {SITE.author.role.toLowerCase()}.
              Trabajamos con un equipo pequeño y un número limitado de encargos al año para
              acompañar cada proyecto de principio a fin.
            </p>
            <p className="mt-5 text-cal/60 leading-relaxed">
              Partimos siempre del sitio: la orientación, la luz, las vistas, lo que ya existe.
              Preferimos materiales honestos y soluciones pasivas antes que añadir instalaciones.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <dl className="mt-10 grid grid-cols-3 border-t border-cal/15">
              {stats.map((s) => (
                <div key={s.label} className="pt-6 pr-4 flex flex-col-reverse">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-cal/50 mt-2">{s.label}</dt>
                  <dd className="text-4xl font-light">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
