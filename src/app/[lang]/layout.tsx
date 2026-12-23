import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { Inter, Instrument_Serif } from 'next/font/google';
import { SITE, absoluteUrl } from '@/lib/seo';
import { defaultLang, isLang, locales, ogLocale } from '@/app/i18n/config';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import '../globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif-display',
});

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

/** Una versión estática por idioma; cualquier otro prefijo da 404. */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const copy = SITE.copy[lang];
  return {
    metadataBase: new URL(SITE.baseUrl),
    title: { default: copy.title, template: `%s | ${SITE.name}` },
    description: copy.description,
    keywords: [...SITE.keywords],
    authors: [{ name: SITE.author.name }],
    creator: SITE.author.name,
    // hreflang: Google sabe que /es y /en son la misma web en dos idiomas
    alternates: {
      canonical: `/${lang}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}`])), 'x-default': `/${defaultLang}` },
    },
    openGraph: {
      type: 'website',
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      url: `${SITE.baseUrl}/${lang}`,
      siteName: SITE.name,
      title: copy.title,
      description: copy.description,
    },
    twitter: { card: 'summary_large_image', title: copy.title, description: copy.description },
    robots: { index: true, follow: true },
    category: 'architecture',
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#f4f1ec',
};

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const copy = SITE.copy[lang];

  const studioJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    additionalType: 'https://schema.org/Architect',
    name: SITE.name,
    description: copy.description,
    url: `${SITE.baseUrl}/${lang}`,
    email: `mailto:${SITE.author.email}`,
    telephone: SITE.author.phone,
    image: absoluteUrl('/opengraph-image'),
    areaServed: ['Valencia', 'Comunitat Valenciana', 'España'],
    knowsLanguage: [...locales],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.author.address,
      addressLocality: SITE.author.location.city,
      addressCountry: SITE.author.location.country,
    },
    founder: { '@type': 'Person', name: SITE.author.name, jobTitle: SITE.author.role[lang] },
    sameAs: [...SITE.author.sameAs],
  };

  return (
    <html lang={lang} className={`${inter.variable} ${serif.variable}`}>
      <body className="font-sans">
        <Navbar />
        {children}
        <Footer lang={lang} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(studioJsonLd) }} />
      </body>
    </html>
  );
}
