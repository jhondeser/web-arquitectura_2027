import type { GalleryItem, Project } from '@/app/types/project';

/**
 * Proyectos del estudio. Contenido de ejemplo: sustitúyelo por las obras reales.
 *
 * - Portada: copia la foto en /public/images y rellena `image`.
 * - Galería: rellena `gallery` con tantas fotos como quieras:
 *     gallery: [
 *       { src: '/images/casa-alba/fachada.jpg', caption: 'Fachada sur' },
 *       { src: '/images/casa-alba/salon.jpg', caption: 'Salón hacia el patio' },
 *     ]
 * - Modelo 3D: copia el .glb optimizado en /public/models y rellena `model`.
 */
export const projects: Project[] = [
  {
    slug: 'casa-alba',
    title: 'Casa Alba',
    category: 'vivienda',
    location: 'Bétera, Valencia',
    year: 2025,
    area: 240,
    status: 'Construido',
    summary: 'Vivienda unifamiliar abierta a un patio interior de olivos.',
    description: [
      'La casa se organiza alrededor de un patio que filtra la luz del sur y ordena el recorrido: zonas de día en planta baja, volcadas al jardín, y dormitorios en un volumen superior que vuela sobre el porche.',
      'Muros de bloque cerámico encalado, carpinterías de madera y un pavimento continuo de microcemento que entra y sale de la casa sin cambiar de cota.',
    ],
    // Modelo de PRUEBA (la catedral): sustituir por el modelo real de la casa
    model: '/models/iglesia.glb',
    tone: 'cal',
    shape: 0,
    featured: true,
  },
  {
    slug: 'atico-ruzafa',
    title: 'Ático en Ruzafa',
    category: 'rehabilitacion',
    location: 'Ruzafa, Valencia',
    year: 2024,
    area: 110,
    status: 'Construido',
    summary: 'Rehabilitación de un ático de 1920 recuperando bóvedas y vigas.',
    description: [
      'Eliminamos tabiques añadidos durante décadas para devolver al ático su planta original. Las bóvedas tabicadas y las vigas de madera se limpian y quedan vistas.',
      'Una pieza de carpintería concentra cocina, almacenaje y baño, dejando libres las fachadas para la luz.',
    ],
    tone: 'terracota',
    shape: 1,
    featured: true,
  },
  {
    slug: 'estudio-marina',
    title: 'Estudio Marina',
    category: 'comercial',
    location: 'La Marina, Valencia',
    year: 2024,
    area: 320,
    status: 'Construido',
    summary: 'Oficinas en una nave portuaria con estructura metálica vista.',
    description: [
      'La nave se ocupa con un sistema de cajas ligeras de madera que alojan salas de reunión y deja libre la gran luz central como espacio de trabajo compartido.',
      'Los lucernarios existentes se recuperan y la instalación de clima se resuelve vista, ordenada sobre la estructura original.',
    ],
    tone: 'hormigon',
    shape: 2,
    featured: true,
  },
  {
    slug: 'casa-del-pinar',
    title: 'Casa del Pinar',
    category: 'vivienda',
    location: 'Serra, Valencia',
    year: 2026,
    area: 190,
    status: 'En obra',
    summary: 'Vivienda escalonada en ladera con cubiertas ajardinadas.',
    description: [
      'Tres plataformas siguen la pendiente del terreno para reducir el movimiento de tierras. Cada nivel tiene su propia terraza, protegida por la cubierta del nivel inferior.',
      'Estructura de hormigón visto y cerramientos de madera tratada, con ventilación cruzada en todas las estancias.',
    ],
    tone: 'madera',
    shape: 3,
    featured: true,
  },
  {
    slug: 'piso-gran-via',
    title: 'Piso Gran Vía',
    category: 'interiorismo',
    location: 'Eixample, Valencia',
    year: 2023,
    area: 145,
    status: 'Construido',
    summary: 'Interiorismo sereno en un piso modernista con techos altos.',
    description: [
      'Respetamos molduras, mosaico hidráulico y carpinterías originales y añadimos lo mínimo: mobiliario a medida en roble y una iluminación indirecta que acompaña los techos.',
    ],
    tone: 'piedra',
    shape: 1,
  },
  {
    slug: 'bodega-requena',
    title: 'Bodega en Requena',
    category: 'comercial',
    location: 'Requena, Valencia',
    year: 2027,
    area: 680,
    status: 'Proyecto',
    summary: 'Sala de catas y nave de crianza semienterrada entre viñedos.',
    description: [
      'La nave de crianza se entierra para aprovechar la inercia térmica del terreno; sobre ella, la sala de catas se abre al paisaje con un gran ventanal corrido.',
    ],
    tone: 'terracota',
    shape: 2,
  },
  {
    slug: 'casa-patio-godella',
    title: 'Casa Patio',
    category: 'rehabilitacion',
    location: 'Godella, Valencia',
    year: 2025,
    area: 210,
    status: 'Construido',
    summary: 'Casa de pueblo rehabilitada con un patio como corazón climático.',
    description: [
      'El patio trasero se convierte en el centro de la vivienda: ventila, refresca e ilumina. Recuperamos muros de tapial y la escalera original.',
    ],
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
    summary: 'Local de barrio con barra de terrazo y celosía cerámica.',
    description: [
      'Una barra continua de terrazo ordena el local. Una celosía cerámica separa la zona de trabajo y deja pasar la luz de la calle hasta el fondo.',
    ],
    tone: 'hormigon',
    shape: 3,
  },
];

export const categoryLabels: Record<Project['category'], string> = {
  vivienda: 'Vivienda',
  rehabilitacion: 'Rehabilitación',
  interiorismo: 'Interiorismo',
  comercial: 'Comercial',
};

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Galería del proyecto: sus fotos o, si aún no tiene, dibujos generativos. */
export function getGallery(project: Project): GalleryItem[] {
  if (project.gallery && project.gallery.length > 0) return project.gallery;
  return [
    { view: 'alzado', caption: 'Alzado principal' },
    { view: 'planta', caption: 'Planta general' },
    { view: 'seccion', caption: 'Sección transversal' },
    { view: 'materiales', caption: 'Paleta de materiales' },
  ];
}
