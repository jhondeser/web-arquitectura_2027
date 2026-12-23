# Web arquitecto — Next.js 16 + React 19 + Tailwind 4

```bash
npm install
npm run dev -- -p 3002   # 3000 y 3001 ya están en uso
```

- Datos del estudio, contacto y SEO: `src/lib/seo.ts`
- Proyectos: `src/app/data/Projects.ts` · Servicios y proceso: `src/app/data/Services.ts`
- Colores y tipografía: `src/app/globals.css` (`@theme`)
- Fotos: ver `public/images/LEEME.md`
- Modelo 3D de la portada (Hero + Estudio + Filosofía, gira con el scroll): `src/app/components/three/`
  y las instrucciones en `public/models/LEEME.md`

## Idiomas (español / inglés)

- Rutas: `/es/...` y `/en/...`. Quien entra en `/` va a su idioma según, por este orden:
  1. el idioma que eligió a mano en el selector ES/EN (se guarda en la cookie `lang`),
  2. el idioma de su navegador,
  3. si su navegador está en otro idioma (alemán, francés…), el país (solo en Vercel): país hispanohablante → español, resto → inglés.
  La lógica está en `src/proxy.ts`.
- Textos de la interfaz: `src/app/i18n/dict.ts` (si falta una traducción, TypeScript avisa).
- Contenidos (proyectos, servicios, proceso): cualquier texto puede ser `'igual en los dos'` o `{ es: '…', en: '…' }`.
- Datos del estudio y textos para Google por idioma: `src/lib/seo.ts`.
