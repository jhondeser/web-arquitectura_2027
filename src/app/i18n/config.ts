/** Idiomas de la web. El primero es el idioma por defecto. */
export const locales = ['es', 'en'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'es';

/** Cookie donde se guarda el idioma que el visitante eligió a mano en el selector. */
export const LANG_COOKIE = 'lang';

export function isLang(value: string | undefined | null): value is Lang {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Texto en todos los idiomas. */
export type L<T> = Record<Lang, T>;

/**
 * Versión "traducible" de un tipo: cualquier texto (o lista de textos) puede escribirse
 * tal cual —igual en todos los idiomas— o como { es: '…', en: '…' }.
 */
export type Loc<T> = T extends string
  ? T | L<T>
  : T extends (infer U)[]
    ? Loc<U>[] | L<T>
    : T extends object
      ? { [K in keyof T]: Loc<T[K]> }
      : T;

function isTranslation(value: object): value is Record<Lang, unknown> {
  const keys = Object.keys(value);
  return keys.length === locales.length && locales.every((l) => keys.includes(l));
}

/** Resuelve un dato traducible al idioma pedido (recorre objetos y listas). */
export function localize<T>(value: Loc<T>, lang: Lang): T {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang)) as T;
  if (value && typeof value === 'object') {
    if (isTranslation(value)) return localize(value[lang] as Loc<T>, lang);
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v as Loc<unknown>, lang)])) as T;
  }
  return value as T;
}

/** Cambia el prefijo de idioma de una ruta: /es/proyectos → /en/proyectos */
export function switchLangPath(pathname: string, lang: Lang): string {
  const parts = pathname.split('/');
  if (parts[1] && isLang(parts[1])) parts[1] = lang;
  else parts.splice(1, 0, lang);
  return parts.join('/') || `/${lang}`;
}

/** Locale de Open Graph por idioma */
export const ogLocale: Record<Lang, string> = { es: 'es_ES', en: 'en_US' };
