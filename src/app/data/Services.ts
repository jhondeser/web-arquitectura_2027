import { localize, type Lang, type Loc } from '@/app/i18n/config';
import type { Service } from '@/app/types/project';

type Step = { step: string; title: string; text: string };

const SERVICES: Loc<Service>[] = [
  {
    id: 'obra-nueva',
    number: '01',
    title: { es: 'Obra nueva', en: 'New build' },
    short: {
      es: 'Viviendas unifamiliares y edificios desde el solar hasta la llave.',
      en: 'Family houses and buildings, from the empty plot to the keys.',
    },
    includes: {
      es: ['Estudio de viabilidad', 'Anteproyecto', 'Proyecto básico y de ejecución', 'Licencia de obra'],
      en: ['Feasibility study', 'Concept design', 'Planning and construction drawings', 'Building permit'],
    },
  },
  {
    id: 'rehabilitacion',
    number: '02',
    title: { es: 'Rehabilitación y reforma', en: 'Refurbishment and renovation' },
    short: {
      es: 'Recuperamos lo valioso de cada edificio y lo adaptamos a hoy.',
      en: 'We recover what is valuable in each building and adapt it to today.',
    },
    includes: {
      es: ['Levantamiento del estado actual', 'Reforma integral', 'Mejora energética', 'Cambio de uso'],
      en: ['Measured survey', 'Full renovation', 'Energy upgrade', 'Change of use'],
    },
  },
  {
    id: 'interiorismo',
    number: '03',
    title: { es: 'Interiorismo', en: 'Interior design' },
    short: {
      es: 'Espacios interiores, mobiliario a medida y selección de materiales.',
      en: 'Interior spaces, bespoke furniture and choice of materials.',
    },
    includes: {
      es: ['Distribución', 'Mobiliario a medida', 'Iluminación', 'Paleta de materiales'],
      en: ['Space planning', 'Bespoke furniture', 'Lighting', 'Material palette'],
    },
  },
  {
    id: 'direccion-obra',
    number: '04',
    title: { es: 'Dirección de obra', en: 'Site supervision' },
    short: {
      es: 'Seguimiento en obra para que lo construido sea lo proyectado.',
      en: 'On-site follow-up so that what gets built is what was designed.',
    },
    includes: {
      es: ['Visitas semanales', 'Control de presupuesto', 'Coordinación de gremios', 'Certificado final'],
      en: ['Weekly site visits', 'Budget control', 'Trade coordination', 'Completion certificate'],
    },
  },
];

const STEPS: Loc<Step>[] = [
  {
    step: '01',
    title: { es: 'Escuchar', en: 'Listen' },
    text: {
      es: 'Visitamos el lugar y entendemos cómo vives, qué necesitas y con qué presupuesto contamos.',
      en: 'We visit the site and understand how you live, what you need and what budget we are working with.',
    },
  },
  {
    step: '02',
    title: { es: 'Dibujar', en: 'Sketch' },
    text: {
      es: 'Proponemos alternativas en planta, maqueta y 3D hasta llegar a la idea que encaja.',
      en: 'We explore options in plan, physical models and 3D until we reach the idea that fits.',
    },
  },
  {
    step: '03',
    title: { es: 'Definir', en: 'Define' },
    text: {
      es: 'Desarrollamos el proyecto técnico, los materiales y el presupuesto detallado.',
      en: 'We develop the technical drawings, the materials and a detailed budget.',
    },
  },
  {
    step: '04',
    title: { es: 'Construir', en: 'Build' },
    text: {
      es: 'Acompañamos la obra semana a semana hasta la entrega de llaves.',
      en: 'We follow the works week by week until the keys are handed over.',
    },
  },
];

export function getServices(lang: Lang): Service[] {
  return localize<Service[]>(SERVICES, lang);
}

export function getProcessSteps(lang: Lang): Step[] {
  return localize<Step[]>(STEPS, lang);
}
