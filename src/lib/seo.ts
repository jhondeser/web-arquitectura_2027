/**
 * Constantes centrales del sitio y SEO.
 * Cambia aquí el nombre del estudio, contacto y dominio: todo el sitio lee de este archivo.
 */
export const SITE = {
  baseUrl: 'https://web-arquitecto.vercel.app',
  name: 'Ferrer Arquitectura',
  shortName: 'FERRER',
  title: 'Ferrer Arquitectura | Estudio de arquitectura en Valencia',
  description:
    'Estudio de arquitectura en Valencia. Vivienda unifamiliar, rehabilitación, interiorismo y proyectos comerciales con una arquitectura sobria, luminosa y pensada para durar.',
  keywords: [
    'arquitecto Valencia',
    'estudio de arquitectura',
    'vivienda unifamiliar',
    'rehabilitación',
    'reforma integral',
    'interiorismo',
    'proyecto básico y de ejecución',
    'dirección de obra',
  ],
  author: {
    name: 'Álvaro Ferrer',
    role: 'Arquitecto colegiado',
    email: 'hola@ferrerarquitectura.es',
    phone: '+34 600 000 000',
    address: 'Carrer de la Pau, 00 · 46002 Valencia',
    location: {
      city: 'Valencia',
      country: 'Spain',
    },
    sameAs: [
      'https://www.instagram.com/',
      'https://www.linkedin.com/',
    ],
  },
  locale: 'es_ES',
} as const;

/** Construye una URL absoluta a partir de un path relativo. */
export function absoluteUrl(path: string = '/'): string {
  if (path.startsWith('http')) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE.baseUrl}${normalized}`;
}
