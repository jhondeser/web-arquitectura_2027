import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif } from 'next/font/google';
import { SITE, absoluteUrl } from '@/lib/seo';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif-display',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.author.name }],
  creator: SITE.author.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    url: SITE.baseUrl,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
  category: 'architecture',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#f4f1ec',
};

const studioJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  additionalType: 'https://schema.org/Architect',
  name: SITE.name,
  description: SITE.description,
  url: SITE.baseUrl,
  email: `mailto:${SITE.author.email}`,
  telephone: SITE.author.phone,
  image: absoluteUrl('/opengraph-image'),
  areaServed: ['Valencia', 'Comunitat Valenciana', 'España'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.author.address,
    addressLocality: SITE.author.location.city,
    addressCountry: SITE.author.location.country,
  },
  founder: { '@type': 'Person', name: SITE.author.name, jobTitle: SITE.author.role },
  sameAs: [...SITE.author.sameAs],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${serif.variable}`}>
      <body className="font-sans">
        <Navbar />
        {children}
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(studioJsonLd) }}
        />
      </body>
    </html>
  );
}
