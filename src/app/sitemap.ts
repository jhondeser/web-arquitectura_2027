import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/seo';
import { locales } from '@/app/i18n/config';
import { getProjectSlugs } from '@/app/data/Projects';

/** Cada página aparece en los dos idiomas, enlazadas entre sí (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: { path: string; priority: number; changeFrequency: 'monthly' | 'yearly' }[] = [
    { path: '', priority: 1, changeFrequency: 'monthly' },
    { path: '/proyectos', priority: 0.9, changeFrequency: 'monthly' },
    ...getProjectSlugs().map((slug) => ({ path: `/proyectos/${slug}`, priority: 0.7, changeFrequency: 'yearly' as const })),
  ];
  return pages.flatMap(({ path, priority, changeFrequency }) =>
    locales.map((lang) => ({
      url: `${SITE.baseUrl}/${lang}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${SITE.baseUrl}/${l}${path}`])) },
    }))
  );
}
