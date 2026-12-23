import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLang, locales } from '@/app/i18n/config';
import { getDict } from '@/app/i18n/dict';
import ProjectsClient from './ProjectsClient';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getDict(lang).projects;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: `/${lang}/proyectos`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/proyectos`])),
    },
  };
}

export default async function ProyectosPage({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <main className="min-h-screen pt-32 pb-24 px-4">
      <ProjectsClient />
    </main>
  );
}
