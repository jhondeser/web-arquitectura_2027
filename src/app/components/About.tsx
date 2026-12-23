import { SITE } from '@/lib/seo';
import type { Lang } from '@/app/i18n/config';
import { getDict } from '@/app/i18n/dict';
import Reveal from './Reveal';

const statValues = ['12', '80+', '4'];

/** Segundo bloque del escenario 3D: el modelo pasa a la izquierda, el texto a la derecha. */
export default function About({ lang }: { lang: Lang }) {
  const t = getDict(lang).about;
  return (
    <div id="estudio" className="min-h-[100svh] flex items-center px-4 py-24 scroll-mt-16">
      <div className="w-full max-w-7xl mx-auto sm:px-2 lg:px-4 flex md:justify-end">
        <div className="md:w-1/2 lg:w-[46%] bg-tinta/60 md:bg-tinta/40 backdrop-blur-md border border-cal/10 p-8 md:p-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.35em] text-terracota mb-4">{t.label}</p>
            <h2 className="text-4xl md:text-5xl font-light leading-tight">
              {t.title} <span className="font-serif italic text-piedra">{t.titleAccent}</span>
              {t.titleEnd}
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-8 text-lg font-light leading-relaxed text-cal/85">
              {t.lead(SITE.name, SITE.author.name, SITE.author.role[lang])}
            </p>
            <p className="mt-5 text-cal/60 leading-relaxed">{t.body}</p>
          </Reveal>
          <Reveal delay={200}>
            <dl className="mt-10 grid grid-cols-3 border-t border-cal/15">
              {t.stats.map((label, i) => (
                <div key={label} className="pt-6 pr-4 flex flex-col-reverse">
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-cal/50 mt-2">{label}</dt>
                  <dd className="text-4xl font-light">{statValues[i]}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
