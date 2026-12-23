'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { SITE } from '@/lib/seo';
import { LANG_COOKIE, locales, switchLangPath, type Lang } from '@/app/i18n/config';
import { useLang } from '@/app/i18n/useLang';
import { getDict } from '@/app/i18n/dict';

type NavItem =
  | { name: string; path: string; type: 'page' }
  | { name: string; type: 'anchor'; targetId: string };

/** Recuerda el idioma elegido a mano durante un año (lo lee proxy.ts). */
function rememberLang(lang: Lang) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export default function Navbar() {
  const lang = useLang();
  const t = getDict(lang).nav;
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const home = `/${lang}`;
  const isHome = pathname === home;
  // Fuera de la home no hay hero oscuro: la barra va sólida desde el inicio
  const solid = isScrolled || !isHome || isOpen;

  const navItems: NavItem[] = [
    { name: t.studio, type: 'anchor', targetId: 'estudio' },
    { name: t.projects, type: 'page', path: '/proyectos' },
    { name: t.services, type: 'anchor', targetId: 'servicios' },
    { name: t.process, type: 'anchor', targetId: 'proceso' },
    { name: t.contact, type: 'anchor', targetId: 'contacto' },
  ];

  const hrefFor = (item: NavItem) => (item.type === 'page' ? `${home}${item.path}` : `${home}#${item.targetId}`);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Si llegamos a la home con un hash, hacer scroll cuando el DOM ya está pintado
  useEffect(() => {
    if (!isHome) return;
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const id = window.requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    });
    return () => window.cancelAnimationFrame(id);
  }, [isHome]);

  const handleAnchorClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
      setIsOpen(false);
      if (isHome) {
        e.preventDefault();
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          window.history.replaceState(null, '', `#${targetId}`);
        }
      }
    },
    [isHome]
  );

  const onItemClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) =>
    item.type === 'anchor' ? handleAnchorClick(e, item.targetId) : setIsOpen(false);

  const isActive = (item: NavItem) => item.type === 'page' && pathname.startsWith(`${home}${item.path}`);

  // Selector de idioma: misma página y misma sección (#servicios…) en el otro idioma
  const switchLang = (e: React.MouseEvent<HTMLAnchorElement>, l: Lang) => {
    e.preventDefault();
    setIsOpen(false);
    rememberLang(l);
    router.push(`${switchLangPath(pathname, l)}${window.location.hash}`, { scroll: false });
  };

  const langSwitch = (className = '') => (
    <div
      role="group"
      aria-label={t.language}
      className={`flex items-center border text-[11px] tracking-[0.15em] transition-colors duration-500 ${
        solid ? 'border-tinta/25' : 'border-cal/40'
      } ${className}`}
    >
      {locales.map((l) =>
        l === lang ? (
          <span
            key={l}
            aria-current="true"
            className={`px-2.5 py-1.5 transition-colors duration-500 ${solid ? 'bg-tinta text-cal' : 'bg-cal text-tinta'}`}
          >
            {l.toUpperCase()}
          </span>
        ) : (
          <Link
            key={l}
            href={switchLangPath(pathname, l)}
            onClick={(e) => switchLang(e, l)}
            hrefLang={l}
            lang={l}
            aria-label={getDict(l).nav.switchTo}
            scroll={false}
            className={`px-2.5 py-1.5 transition-colors ${
              solid ? 'text-grafito/60 hover:text-tinta hover:bg-tinta/5' : 'text-cal/70 hover:text-cal hover:bg-cal/10'
            }`}
          >
            {l.toUpperCase()}
          </Link>
        )
      )}
    </div>
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid ? 'bg-cal/90 backdrop-blur-lg border-b border-tinta/10 py-3' : 'bg-transparent py-6'
      }`}
      aria-label={t.main}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            href={home}
            aria-label={`${SITE.name} - ${t.home}`}
            className={`flex items-center gap-3 transition-colors duration-500 ${solid ? 'text-tinta' : 'text-cal'}`}
            onClick={() => setIsOpen(false)}
          >
            <svg width="34" height="34" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="38" height="38" stroke="currentColor" strokeWidth="2" />
              <path d="M8 32V16L20 8L32 16V32" stroke="currentColor" strokeWidth="2" />
              <rect x="17" y="22" width="6" height="10" className="fill-terracota" />
            </svg>
            <span className="text-sm font-semibold tracking-[0.35em]">{SITE.shortName}</span>
          </Link>

          {/* Menú escritorio */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={hrefFor(item)}
                onClick={(e) => onItemClick(e, item)}
                className={`relative py-2 text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-300 group ${
                  solid ? 'text-grafito hover:text-terracota' : 'text-cal/90 hover:text-cal'
                } ${isActive(item) ? '!text-terracota' : ''}`}
              >
                {item.name}
                <span
                  className={`absolute bottom-0 left-0 h-px bg-terracota transition-all duration-300 group-hover:w-full ${
                    isActive(item) ? 'w-full' : 'w-0'
                  }`}
                />
              </Link>
            ))}
            <Link
              href={`${home}#contacto`}
              onClick={(e) => handleAnchorClick(e, 'contacto')}
              className={`px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] border transition-all duration-300 ${
                solid
                  ? 'border-tinta text-tinta hover:bg-tinta hover:text-cal'
                  : 'border-cal/70 text-cal hover:bg-cal hover:text-tinta'
              }`}
            >
              {t.book}
            </Link>
            {langSwitch()}
          </div>

          {/* Móvil: idioma siempre visible + botón de menú */}
          <div className="lg:hidden flex items-center gap-3">
            {langSwitch()}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? t.closeMenu : t.openMenu}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className={`p-2 transition-colors duration-300 ${solid ? 'text-tinta' : 'text-cal'}`}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                {isOpen ? (
                  <path strokeLinecap="square" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="square" strokeWidth={1.5} d="M4 8h16M4 16h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        <div
          id="mobile-menu"
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="border-t border-tinta/10 pt-4 pb-2 flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={hrefFor(item)}
                onClick={(e) => onItemClick(e, item)}
                className="py-3 text-sm uppercase tracking-[0.2em] text-grafito hover:text-terracota transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
