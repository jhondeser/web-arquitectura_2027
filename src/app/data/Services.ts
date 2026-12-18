import type { Service } from '@/app/types/project';

export const services: Service[] = [
  {
    id: 'obra-nueva',
    number: '01',
    title: 'Obra nueva',
    short: 'Viviendas unifamiliares y edificios desde el solar hasta la llave.',
    includes: ['Estudio de viabilidad', 'Anteproyecto', 'Proyecto básico y de ejecución', 'Licencia de obra'],
  },
  {
    id: 'rehabilitacion',
    number: '02',
    title: 'Rehabilitación y reforma',
    short: 'Recuperamos lo valioso de cada edificio y lo adaptamos a hoy.',
    includes: ['Levantamiento del estado actual', 'Reforma integral', 'Mejora energética', 'Cambio de uso'],
  },
  {
    id: 'interiorismo',
    number: '03',
    title: 'Interiorismo',
    short: 'Espacios interiores, mobiliario a medida y selección de materiales.',
    includes: ['Distribución', 'Mobiliario a medida', 'Iluminación', 'Paleta de materiales'],
  },
  {
    id: 'direccion-obra',
    number: '04',
    title: 'Dirección de obra',
    short: 'Seguimiento en obra para que lo construido sea lo proyectado.',
    includes: ['Visitas semanales', 'Control de presupuesto', 'Coordinación de gremios', 'Certificado final'],
  },
];

export const processSteps = [
  { step: '01', title: 'Escuchar', text: 'Visitamos el lugar y entendemos cómo vives, qué necesitas y con qué presupuesto contamos.' },
  { step: '02', title: 'Dibujar', text: 'Proponemos alternativas en planta, maqueta y 3D hasta llegar a la idea que encaja.' },
  { step: '03', title: 'Definir', text: 'Desarrollamos el proyecto técnico, los materiales y el presupuesto detallado.' },
  { step: '04', title: 'Construir', text: 'Acompañamos la obra semana a semana hasta la entrega de llaves.' },
];
