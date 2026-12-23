'use client';

import { useParams } from 'next/navigation';
import { defaultLang, isLang, type Lang } from './config';

/** Idioma actual en componentes de cliente (sale del segmento /[lang]). */
export function useLang(): Lang {
  const params = useParams<{ lang?: string }>();
  const lang = params?.lang;
  return isLang(lang) ? lang : defaultLang;
}
