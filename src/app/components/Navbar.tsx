'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/seo';

type NavItem =
  | { name: string; href: string; type: 'page' }
  | { name: string; href: string; type: 'anchor'; targetId: string };

const navItems: NavItem[] = [
  { name: 'Estudio', href: '/#estudio', type: 'anchor', targetId: 'estudio' },
  { name: 'Proyectos', href: '/proyectos', type: 'page' },
  { name: 'Servicios', href: '/#servicios', type: 'anchor', targetId: 'servicios' },
  { name: 'Proceso', href: '/#proceso', type: 'anchor', targetId: 'proceso' },
  { name: 'Contacto', href: '/#contacto', type: 'anchor', targetId: 'contacto' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Fuera de la home no hay hero oscuro: la barra va sólida desde el inicio
  const solid = isScrolled || pathname !== '/' || isOpen;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Si llegamos a "/" con un hash, hacer scroll cuando el DOM ya está pintado
  useEffect(() => {
    if (pathname !== '/') return;
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const id = window.requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  const handleAnchorClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
      setIsOpen(false);
      if (pathname === '/') {
        e.preventDefault();
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          window.history.replaceState(null, '', `#${targetId}`);
        }
      }
    },
    [pathname]
  );

  const isActive = (item: NavItem) => item.type === 'page' && pathname.startsWith(item.href);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid
          ? 'bg-cal/90 backdrop-blur-lg border-b border-tinta/10 py-3'
          : 'bg-transparent py-6'
      }`}
      aria-label="Principal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            href="/"
            aria-label={`${SITE.name} - Inicio`}
            className={`flex items-center gap-3 transition-colors duration-500 ${
              solid ? 'text-tinta' : 'text-cal'
            }`}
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
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={
                  item.type === 'anchor'
                    ? (e) => handleAnchorClick(e, item.targetId)
                    : () => setIsOpen(false)
                }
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
              href="/#contacto"
              onClick={(e) => handleAnchorClick(e, 'contacto')}
              className={`px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] border transition-all duration-300 ${
                solid
                  ? 'border-tinta text-tinta hover:bg-tinta hover:text-cal'
                  : 'border-cal/70 text-cal hover:bg-cal hover:text-tinta'
              }`}
            >
              Pedir cita
            </Link>
          </div>

          {/* Botón menú móvil */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className={`md:hidden p-2 transition-colors duration-300 ${solid ? 'text-tinta' : 'text-cal'}`}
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

        {/* Menú móvil */}
        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="border-t border-tinta/10 pt-4 pb-2 flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={
                  item.type === 'anchor'
                    ? (e) => handleAnchorClick(e, item.targetId)
                    : () => setIsOpen(false)
                }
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
