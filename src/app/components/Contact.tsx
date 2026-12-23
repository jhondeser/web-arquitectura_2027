'use client';

import { useState } from 'react';
import { SITE } from '@/lib/seo';
import { useLang } from '@/app/i18n/useLang';
import { getDict } from '@/app/i18n/dict';

export default function Contact() {
  const t = getDict(useLang()).contact;
  // Guardamos la posición, no el texto: así la elección se mantiene al cambiar de idioma
  const [typeIndex, setTypeIndex] = useState(0);
  const type = t.types[typeIndex];

  // Sin backend: abre el cliente de correo con el mensaje ya redactado.
  // Si quieres envío directo, aquí puedes conectar EmailJS como en otros proyectos.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = t.mail.subject(type, String(data.get('name')));
    const body = [
      `${t.mail.name}: ${data.get('name')}`,
      `${t.mail.email}: ${data.get('email')}`,
      `${t.mail.phone}: ${data.get('phone') || '-'}`,
      `${t.mail.location}: ${data.get('location') || '-'}`,
      `${t.mail.type}: ${type}`,
      '',
      `${data.get('message')}`,
    ].join('\n');
    window.location.assign(`mailto:${SITE.author.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  const inputClass =
    'w-full bg-transparent border-b border-cal/25 py-3 text-cal placeholder:text-cal/35 focus:outline-none focus:border-terracota transition-colors';

  return (
    <section id="contacto" className="py-24 md:py-32 px-4 bg-tinta text-cal scroll-mt-16">
      <div className="max-w-7xl mx-auto sm:px-2 lg:px-4 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.35em] text-terracota mb-4">{t.label}</p>
          <h2 className="text-4xl md:text-6xl font-light leading-tight">
            {t.title} <span className="font-serif italic text-piedra">{t.titleAccent}</span>
          </h2>
          <p className="mt-6 text-cal/60 leading-relaxed max-w-sm">{t.intro}</p>

          <dl className="mt-12 space-y-6 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.25em] text-cal/40 mb-1">{t.email}</dt>
              <dd>
                <a href={`mailto:${SITE.author.email}`} className="hover:text-terracota transition-colors">
                  {SITE.author.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.25em] text-cal/40 mb-1">{t.phone}</dt>
              <dd>
                <a href={`tel:${SITE.author.phone.replace(/\s/g, '')}`} className="hover:text-terracota transition-colors">
                  {SITE.author.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.25em] text-cal/40 mb-1">{t.studio}</dt>
              <dd className="text-cal/80">{SITE.author.address}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-6 lg:col-start-7 space-y-8">
          <fieldset>
            <legend className="text-[11px] uppercase tracking-[0.25em] text-cal/40 mb-4">{t.type}</legend>
            <div className="flex flex-wrap gap-2">
              {t.types.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setTypeIndex(i)}
                  aria-pressed={typeIndex === i}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.15em] border transition-colors ${
                    typeIndex === i
                      ? 'bg-cal text-tinta border-cal'
                      : 'border-cal/25 text-cal/70 hover:border-cal hover:text-cal'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid sm:grid-cols-2 gap-8">
            <label className="block">
              <span className="sr-only">{t.name}</span>
              <input name="name" required placeholder={`${t.name} *`} className={inputClass} autoComplete="name" />
            </label>
            <label className="block">
              <span className="sr-only">{t.email}</span>
              <input name="email" type="email" required placeholder={`${t.email} *`} className={inputClass} autoComplete="email" />
            </label>
            <label className="block">
              <span className="sr-only">{t.phone}</span>
              <input name="phone" type="tel" placeholder={t.phone} className={inputClass} autoComplete="tel" />
            </label>
            <label className="block">
              <span className="sr-only">{t.location}</span>
              <input name="location" placeholder={t.location} className={inputClass} />
            </label>
          </div>
          <label className="block">
            <span className="sr-only">{t.message}</span>
            <textarea
              name="message"
              required
              rows={4}
              placeholder={t.messagePlaceholder}
              className={`${inputClass} resize-none`}
            />
          </label>

          <button
            type="submit"
            className="group inline-flex items-center gap-3 bg-terracota text-cal px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] hover:bg-cal hover:text-tinta transition-colors duration-300"
          >
            {t.send}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </form>
      </div>
    </section>
  );
}
