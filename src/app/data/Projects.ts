import { localize, type Lang, type Loc } from '@/app/i18n/config';
import { getDict } from '@/app/i18n/dict';
import type { GalleryItem, Project } from '@/app/types/project';

/**
 * Proyectos del estudio. Contenido de ejemplo: sustitúyelo por las obras reales.
 *
 * Cualquier texto puede ir tal cual (igual en los dos idiomas) o como { es: '…', en: '…' }.
 *
 * - Portada: copia la foto en /public/images y rellena `image`.
 * - Galería: rellena `gallery` con tantas fotos como quieras:
 *     gallery: [
 *       { src: '/images/casa-alba/fachada.jpg', caption: { es: 'Fachada sur', en: 'South facade' } },
 *       { src: '/images/casa-alba/salon.jpg', caption: { es: 'Salón hacia el patio', en: 'Living room facing the courtyard' } },
 *     ]
 * - Modelo 3D: copia el .glb optimizado en /public/models y rellena `model`.
 */
const PROJECTS: Loc<Project>[] = [
  {
    slug: 'casa-alba',
    title: 'Casa Alba',
    category: 'vivienda',
    location: 'Bétera, Valencia',
    year: 2025,
    area: 240,
    status: 'Construido',
    summary: {
      es: 'Vivienda unifamiliar abierta a un patio interior de olivos.',
      en: 'A family house opening onto an inner courtyard of olive trees.',
    },
    description: {
      es: [
        'La casa se organiza alrededor de un patio que filtra la luz del sur y ordena el recorrido: zonas de día en planta baja, volcadas al jardín, y dormitorios en un volumen superior que vuela sobre el porche.',
        'Muros de bloque cerámico encalado, carpinterías de madera y un pavimento continuo de microcemento que entra y sale de la casa sin cambiar de cota.',
      ],
      en: [
        'The house is organised around a courtyard that filters the southern light and sets the route through it: living areas on the ground floor, open to the garden, and bedrooms in an upper volume that cantilevers over the porch.',
        'Lime-washed ceramic block walls, timber window frames and a continuous microcement floor that runs in and out of the house at a single level.',
      ],
    },
    // Modelo de PRUEBA (la catedral): sustituir por el modelo real de la casa
    model: '/models/iglesia.glb',
    tone: 'cal',
    shape: 0,
    featured: true,
  },
  {
    slug: 'atico-ruzafa',
    title: { es: 'Ático en Ruzafa', en: 'Ruzafa Penthouse' },
    category: 'rehabilitacion',
    location: 'Ruzafa, Valencia',
    year: 2024,
    area: 110,
    status: 'Construido',
    summary: {
      es: 'Rehabilitación de un ático de 1920 recuperando bóvedas y vigas.',
      en: 'Refurbishment of a 1920s penthouse, restoring its vaults and beams.',
    },
    description: {
      es: [
        'Eliminamos tabiques añadidos durante décadas para devolver al ático su planta original. Las bóvedas tabicadas y las vigas de madera se limpian y quedan vistas.',
        'Una pieza de carpintería concentra cocina, almacenaje y baño, dejando libres las fachadas para la luz.',
      ],
      en: [
        'We removed partitions added over decades to give the penthouse back its original plan. The thin-tile vaults and timber beams were cleaned and left exposed.',
        'A single joinery piece holds the kitchen, storage and bathroom, keeping the facades free for daylight.',
      ],
    },
    tone: 'terracota',
    shape: 1,
    featured: true,
  },
  {
    slug: 'estudio-marina',
    title: { es: 'Estudio Marina', en: 'Marina Studio' },
    category: 'comercial',
    location: 'La Marina, Valencia',
    year: 2024,
    area: 320,
    status: 'Construido',
    summary: {
      es: 'Oficinas en una nave portuaria con estructura metálica vista.',
      en: 'Offices inside a harbour warehouse with an exposed steel structure.',
    },
    description: {
      es: [
        'La nave se ocupa con un sistema de cajas ligeras de madera que alojan salas de reunión y deja libre la gran luz central como espacio de trabajo compartido.',
        'Los lucernarios existentes se recuperan y la instalación de clima se resuelve vista, ordenada sobre la estructura original.',
      ],
      en: [
        'The warehouse is filled with light timber boxes that hold the meeting rooms, leaving the large central span free as a shared workspace.',
        'The existing skylights were restored and the HVAC runs exposed, neatly laid out along the original structure.',
      ],
    },
    tone: 'hormigon',
    shape: 2,
    featured: true,
  },
  {
    slug: 'casa-del-pinar',
    title: { es: 'Casa del Pinar', en: 'Pine Forest House' },
    category: 'vivienda',
    location: 'Serra, Valencia',
    year: 2026,
    area: 190,
    status: 'En obra',
    summary: {
      es: 'Vivienda escalonada en ladera con cubiertas ajardinadas.',
      en: 'A stepped hillside house with green roofs.',
    },
    description: {
      es: [
        'Tres plataformas siguen la pendiente del terreno para reducir el movimiento de tierras. Cada nivel tiene su propia terraza, protegida por la cubierta del nivel inferior.',
        'Estructura de hormigón visto y cerramientos de madera tratada, con ventilación cruzada en todas las estancias.',
      ],
      en: [
        'Three platforms follow the slope to keep earthworks to a minimum. Each level has its own terrace, sheltered by the roof of the level below.',
        'Exposed concrete structure and treated timber cladding, with cross ventilation in every room.',
      ],
    },
    tone: 'madera',
    shape: 3,
    featured: true,
  },
  {
    slug: 'piso-gran-via',
    title: { es: 'Piso Gran Vía', en: 'Gran Vía Apartment' },
    category: 'interiorismo',
    location: 'Eixample, Valencia',
    year: 2023,
    area: 145,
    status: 'Construido',
    summary: {
      es: 'Interiorismo sereno en un piso modernista con techos altos.',
      en: 'Calm interior design in a high-ceilinged Art Nouveau apartment.',
    },
    description: {
      es: [
        'Respetamos molduras, mosaico hidráulico y carpinterías originales y añadimos lo mínimo: mobiliario a medida en roble y una iluminación indirecta que acompaña los techos.',
      ],
      en: [
        'We kept the original mouldings, encaustic tiles and joinery and added as little as possible: bespoke oak furniture and indirect lighting that follows the ceilings.',
      ],
    },
    tone: 'piedra',
    shape: 1,
  },
  {
    slug: 'bodega-requena',
    title: { es: 'Bodega en Requena', en: 'Requena Winery' },
    category: 'comercial',
    location: 'Requena, Valencia',
    year: 2027,
    area: 680,
    status: 'Proyecto',
    summary: {
      es: 'Sala de catas y nave de crianza semienterrada entre viñedos.',
      en: 'A tasting room and half-buried ageing cellar among the vineyards.',
    },
    description: {
      es: [
        'La nave de crianza se entierra para aprovechar la inercia térmica del terreno; sobre ella, la sala de catas se abre al paisaje con un gran ventanal corrido.',
      ],
      en: [
        'The ageing cellar is set into the ground to make use of its thermal mass; above it, the tasting room opens to the landscape through a long continuous window.',
      ],
    },
    tone: 'terracota',
    shape: 2,
  },
  {
    slug: 'casa-patio-godella',
    title: { es: 'Casa Patio', en: 'Courtyard House' },
    category: 'rehabilitacion',
    location: 'Godella, Valencia',
    year: 2025,
    area: 210,
    status: 'Construido',
    summary: {
      es: 'Casa de pueblo rehabilitada con un patio como corazón climático.',
      en: 'A refurbished village house with a courtyard as its climatic heart.',
    },
    description: {
      es: [
        'El patio trasero se convierte en el centro de la vivienda: ventila, refresca e ilumina. Recuperamos muros de tapial y la escalera original.',
      ],
      en: [
        'The back courtyard becomes the centre of the house: it ventilates, cools and brings in light. We restored the rammed-earth walls and the original staircase.',
      ],
    },
    tone: 'cal',
    shape: 0,
  },
  {
    slug: 'cafe-benimaclet',
    title: 'Café Benimaclet',
    category: 'interiorismo',
    location: 'Benimaclet, Valencia',
    year: 2026,
    area: 85,
    status: 'Construido',
    summary: {
      es: 'Local de barrio con barra de terrazo y celosía cerámica.',
      en: 'A neighbourhood café with a terrazzo bar and a ceramic lattice screen.',
    },
    description: {
      es: [
        'Una barra continua de terrazo ordena el local. Una celosía cerámica separa la zona de trabajo y deja pasar la luz de la calle hasta el fondo.',
      ],
      en: [
        'A continuous terrazzo bar organises the space. A ceramic lattice screens off the work area while letting street light reach the back.',
      ],
    },
    tone: 'hormigon',
    shape: 3,
  },
];

/** Proyectos en el idioma pedido. */
export function getProjects(lang: Lang): Project[] {
  return localize<Project[]>(PROJECTS, lang);
}

export function getProject(slug: string, lang: Lang): Project | undefined {
  return getProjects(lang).find((p) => p.slug === slug);
}

/** Todos los slugs (son iguales en los dos idiomas). */
export function getProjectSlugs(): string[] {
  return PROJECTS.map((p) => p.slug as string);
}

/** Galería del proyecto: sus fotos o, si aún no tiene, dibujos generativos. */
export function getGallery(project: Project, lang: Lang): GalleryItem[] {
  if (project.gallery && project.gallery.length > 0) return project.gallery;
  const captions = getDict(lang).gallery.drawings;
  return (['alzado', 'planta', 'seccion', 'materiales'] as const).map((view) => ({ view, caption: captions[view] }));
}
