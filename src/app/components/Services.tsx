'use client';

import { useState } from 'react';
import { getServices } from '@/app/data/Services';
import { useLang } from '@/app/i18n/useLang';
import { getDict } from '@/app/i18n/dict';

export default function Services() {
  const lang = useLang();
  const t = getDict(lang).services;
  const services = getServices(lang);
  const [open, setOpen] = useState<string>(services[0].id);

  return (
    <section id="servicios" className="py-24 md:py-32 px-4 bg-cal-dark scroll-mt-16">
      <div className="max-w-7xl mx-auto sm:px-2 lg:px-4 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.35em] text-terracota mb-4">{t.label}</p>
          <h2 className="text-4xl md:text-5xl font-light leading-tight">
            {t.title} <span className="font-serif italic">{t.titleAccent}</span>
          </h2>
          <p className="mt-6 text-hormigon leading-relaxed max-w-sm">
            {t.intro}
          </p>
        </div>

        <ul className="lg:col-span-7 lg:col-start-6 border-t border-tinta/15">
          {services.map((s) => {
            const isOpen = open === s.id;
            return (
              <li key={s.id} className="border-b border-tinta/15">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? '' : s.id)}
                  aria-expanded={isOpen}
                  aria-controls={`servicio-${s.id}`}
                  className="group w-full flex items-center gap-6 py-7 text-left"
                >
                  <span className="text-xs text-hormigon tracking-[0.2em] w-8">{s.number}</span>
                  <span
                    className={`flex-1 text-2xl md:text-3xl font-light transition-colors ${
                      isOpen ? 'text-terracota' : 'group-hover:text-terracota'
                    }`}
                  >
                    {s.title}
                  </span>
                  <span
                    className={`relative w-5 h-5 shrink-0 transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`}
                    aria-hidden="true"
                  >
                    <span className="absolute top-1/2 left-0 w-5 h-px bg-current" />
                    <span className="absolute left-1/2 top-0 h-5 w-px bg-current" />
                  </span>
                </button>
                <div
                  id={`servicio-${s.id}`}
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pl-14 pb-8">
                      <p className="text-grafito leading-relaxed max-w-lg">{s.short}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {s.includes.map((item) => (
                          <li
                            key={item}
                            className="text-[11px] uppercase tracking-[0.15em] border border-tinta/20 px-3 py-1.5"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
