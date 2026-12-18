export type ProjectCategory = 'vivienda' | 'rehabilitacion' | 'interiorismo' | 'comercial';

/** Paleta "material" que usa el dibujo generativo cuando el proyecto aún no tiene foto. */
export type ProjectTone = 'piedra' | 'hormigon' | 'madera' | 'cal' | 'terracota';

/** Tipo de dibujo generativo que se muestra cuando una imagen de la galería no tiene foto. */
export type DrawingView = 'alzado' | 'planta' | 'seccion' | 'materiales';

export interface GalleryItem {
  /** Ruta en /public, p. ej. '/images/casa-alba/salon.jpg'. Si falta, se dibuja `view`. */
  src?: string;
  caption: string;
  view?: DrawingView;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: number;
  area: number; // m²
  status: 'Construido' | 'En obra' | 'Proyecto';
  summary: string;
  description: string[];
  /** Imagen de portada (tarjetas y cabecera). Si falta, se dibuja un alzado generativo. */
  image?: string;
  /** Galería de la página del proyecto. Si falta, se muestran dibujos generativos. */
  gallery?: GalleryItem[];
  /** Modelo 3D (.glb) en /public, p. ej. '/models/casa-alba.glb'. Si falta, no se muestra el visor. */
  model?: string;
  tone: ProjectTone;
  /** Variante del dibujo generativo (0-3) */
  shape: 0 | 1 | 2 | 3;
  featured?: boolean;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  short: string;
  includes: string[];
}
