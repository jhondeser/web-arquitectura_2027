import { NextResponse, type NextRequest } from 'next/server';
import { defaultLang, isLang, LANG_COOKIE, locales, type Lang } from '@/app/i18n/config';

/**
 * Las rutas sin idioma (/, /proyectos…) se redirigen a /es o /en.
 * Next 16: este archivo sustituye a middleware.ts.
 *
 * Orden de decisión:
 *  1. El idioma que el visitante eligió a mano en el selector (cookie).
 *  2. El idioma de su navegador (cabecera Accept-Language). Es el mejor indicador:
 *     un hispanohablante en EE. UU. verá español; un británico en Valencia, inglés.
 *  3. Si su navegador está en un idioma que no tenemos (alemán, francés…), el país
 *     desde el que visita (Vercel lo añade en producción): país hispanohablante → es; resto → en.
 */

/** Países donde el español es lengua oficial o mayoritaria. */
const SPANISH_SPEAKING = new Set([
  'ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO',
  'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'GQ',
]);

function fromAcceptLanguage(header: string): Lang | null {
  const wanted = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((w) => w.lang && w.lang !== '*')
    .sort((a, b) => b.q - a.q);
  return wanted.find((w) => isLang(w.lang))?.lang as Lang | undefined ?? null;
}

function fromCountry(request: NextRequest): Lang | null {
  const country = (request.headers.get('x-vercel-ip-country') ?? request.headers.get('cf-ipcountry'))?.toUpperCase();
  if (!country || country === 'XX') return null;
  return SPANISH_SPEAKING.has(country) ? 'es' : 'en';
}

function preferredLang(request: NextRequest): Lang {
  const chosen = request.cookies.get(LANG_COOKIE)?.value;
  if (isLang(chosen)) return chosen;

  const header = request.headers.get('accept-language');
  if (header) {
    const browser = fromAcceptLanguage(header);
    if (browser) return browser;
    // El navegador pide un idioma que no tenemos: el país decide; si no lo sabemos, inglés
    return fromCountry(request) ?? 'en';
  }

  // Sin cabecera (bots, herramientas): país o idioma por defecto
  return fromCountry(request) ?? defaultLang;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split('/')[1];
  if (first && (locales as readonly string[]).includes(first)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLang(request)}${pathname === '/' ? '' : pathname}`;
  const response = NextResponse.redirect(url);
  // La respuesta depende de estas cabeceras: que ninguna caché la sirva a otro visitante
  response.headers.set('Vary', 'Accept-Language, Cookie');
  return response;
}

export const config = {
  // Todo salvo recursos internos, API y archivos con extensión (imágenes, modelos, sitemap, robots…)
  matcher: ['/((?!_next|api|opengraph-image|.*\\..*).*)'],
};
