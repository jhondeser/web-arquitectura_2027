import type { Lang } from '@/app/i18n/config';
import { getDict } from '@/app/i18n/dict';
import { getProcessSteps } from '@/app/data/Services';
import Reveal from './Reveal';

export default function Process({ lang }: { lang: Lang }) {
  const t = getDict(lang).process;
  const processSteps = getProcessSteps(lang);
  return (
    <section id="proceso" className="py-24 md:py-32 px-4 blueprint-grid scroll-mt-16">
      <div className="max-w-7xl mx-auto sm:px-2 lg:px-4">
        <Reveal className="max-w-2xl mb-16">
          <p className="text-xs uppercase tracking-[0.35em] text-terracota mb-4">{t.label}</p>
          <h2 className="text-4xl md:text-5xl font-light">
            {t.title} <span className="font-serif italic">{t.titleAccent}</span>
          </h2>
        </Reveal>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-tinta/15 border border-tinta/15">
          {processSteps.map((s, i) => (
            <li key={s.step} className="bg-cal">
              <Reveal delay={i * 120} className="p-8 h-full">
                <span className="block text-6xl font-light text-piedra">{s.step}</span>
                <h3 className="mt-8 text-xl font-medium tracking-wide">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-hormigon">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
