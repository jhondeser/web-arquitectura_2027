import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/seo';
import { projects } from '@/app/data/Projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.baseUrl, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE.baseUrl}/proyectos`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...projects.map((p) => ({
      url: `${SITE.baseUrl}/proyectos/${p.slug}`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
