'use client';

import Link from 'next/link';
import { useLang } from '@/app/i18n/useLang';
import { getDict } from '@/app/i18n/dict';

export default function NotFound() {
  const lang = useLang();
  const t = getDict(lang).notFound;
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center blueprint-grid">
      <p className="text-xs uppercase tracking-[0.35em] text-terracota mb-4">{t.label}</p>
      <h1 className="text-5xl md:text-7xl font-light">
        {t.title} <span className="font-serif italic">{t.titleAccent}</span>
      </h1>
      <Link
        href={`/${lang}`}
        className="mt-10 text-xs uppercase tracking-[0.2em] border-b border-tinta pb-1 hover:text-terracota hover:border-terracota transition-colors"
      >
        {t.home}
      </Link>
    </main>
  );
}
