import Link from 'next/link';
import { SITE } from '@/lib/seo';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-tinta text-cal/50 border-t border-cal/10 px-4 py-10">
      <div className="max-w-7xl mx-auto sm:px-2 lg:px-4 flex flex-col md:flex-row gap-6 md:items-center md:justify-between text-xs tracking-[0.15em] uppercase">
        <p>
          © {year} {SITE.name}
        </p>
        <nav className="flex gap-6" aria-label="Pie de página">
          <Link href="/proyectos" className="hover:text-cal transition-colors">Proyectos</Link>
          {SITE.author.sameAs.map((url) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="hover:text-cal transition-colors">
              {url.includes('instagram') ? 'Instagram' : url.includes('linkedin') ? 'LinkedIn' : 'Web'}
            </a>
          ))}
        </nav>
        <p>{SITE.author.location.city} · España</p>
      </div>
    </footer>
  );
}
