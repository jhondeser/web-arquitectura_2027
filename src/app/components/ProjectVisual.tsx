import Image from 'next/image';
import type { DrawingView, Project, ProjectTone } from '@/app/types/project';
import { Drawing, tones } from './Drawings';
import type { Lang } from '@/app/i18n/config';

/**
 * Muestra la foto del proyecto si existe; si no, dibuja un alzado
 * generativo con la paleta de materiales del proyecto.
 */

function Windows({ x, y, cols, rows, w, h, gapX, gapY, fill }: {
  x: number; y: number; cols: number; rows: number; w: number; h: number; gapX: number; gapY: number; fill: string;
}) {
  const items = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      items.push(<rect key={`${r}-${c}`} x={x + c * (w + gapX)} y={y + r * (h + gapY)} width={w} height={h} fill={fill} />);
    }
  }
  return <>{items}</>;
}

function Elevation({ shape, tone }: { shape: Project['shape']; tone: ProjectTone }) {
  const t = tones[tone];
  const glass = '#2b2a27';
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" className="w-full h-full" aria-hidden="true">
      <rect width="800" height="600" fill={t.sky} />
      {/* sol / luz */}
      <circle cx="640" cy="130" r="54" fill={t.wall} opacity="0.55" />

      {shape === 0 && (
        <g>
          {/* planta baja */}
          <rect x="120" y="330" width="460" height="150" fill={t.wall} />
          <rect x="120" y="330" width="460" height="14" fill={t.shade} />
          <rect x="300" y="370" width="220" height="110" fill={glass} />
          <rect x="300" y="370" width="2" height="110" fill={t.wall} />
          <rect x="410" y="370" width="2" height="110" fill={t.wall} />
          {/* volumen que vuela */}
          <rect x="260" y="220" width="420" height="110" fill={t.wall} />
          <rect x="260" y="316" width="420" height="14" fill={t.shade} opacity="0.7" />
          <rect x="560" y="250" width="90" height="50" fill={glass} />
          <rect x="300" y="262" width="200" height="10" fill={t.accent} />
          {/* árbol */}
          <line x1="190" y1="480" x2="190" y2="400" stroke={t.ground} strokeWidth="5" />
          <circle cx="190" cy="380" r="42" fill={t.ground} opacity="0.55" />
        </g>
      )}

      {shape === 1 && (
        <g>
          <rect x="200" y="120" width="400" height="360" fill={t.wall} />
          <rect x="200" y="120" width="400" height="18" fill={t.shade} />
          <Windows x={240} y={175} cols={4} rows={3} w={52} h={78} gapX={40} gapY={36} fill={glass} />
          {/* balcones */}
          {[0, 1, 2].map((r) => (
            <rect key={r} x="230" y={253 + r * 114} width="340" height="4" fill={t.accent} />
          ))}
          {/* ático retranqueado */}
          <rect x="280" y="70" width="240" height="50" fill={t.shade} />
          <rect x="300" y="82" width="200" height="30" fill={glass} />
          <rect x="560" y="120" width="40" height="360" fill={t.shade} opacity="0.45" />
        </g>
      )}

      {shape === 2 && (
        <g>
          {/* nave con cubierta en diente de sierra */}
          <path d="M100 260 L200 190 L200 260 L300 190 L300 260 L400 190 L400 260 L500 190 L500 260 L600 190 L600 260 L700 190 L700 480 L100 480 Z" fill={t.wall} />
          <path d="M200 190 L200 260 L300 190 L300 260 L400 190 L400 260 L500 190 L500 260 L600 190 L600 260 L700 190" stroke={t.shade} strokeWidth="6" fill="none" />
          <rect x="140" y="330" width="520" height="150" fill={glass} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={140 + i * 65} y="330" width="3" height="150" fill={t.wall} />
          ))}
          <rect x="100" y="300" width="600" height="10" fill={t.accent} />
        </g>
      )}

      {shape === 3 && (
        <g>
          {/* ladera */}
          <path d="M0 480 L0 300 L800 520 L800 600 L0 600 Z" fill={t.ground} opacity="0.35" />
          {/* plataformas escalonadas */}
          <rect x="90" y="250" width="260" height="90" fill={t.wall} />
          <rect x="80" y="240" width="280" height="12" fill={t.shade} />
          <rect x="120" y="275" width="160" height="50" fill={glass} />
          <rect x="300" y="340" width="260" height="90" fill={t.wall} />
          <rect x="290" y="330" width="280" height="12" fill={t.shade} />
          <rect x="340" y="365" width="170" height="50" fill={glass} />
          <rect x="510" y="430" width="240" height="80" fill={t.wall} />
          <rect x="500" y="420" width="260" height="12" fill={t.shade} />
          <rect x="550" y="452" width="150" height="42" fill={glass} />
          {/* verde en cubiertas */}
          <rect x="80" y="232" width="280" height="8" fill="#6f7a52" />
          <rect x="290" y="322" width="280" height="8" fill="#6f7a52" />
          <rect x="500" y="412" width="260" height="8" fill="#6f7a52" />
          <rect x="360" y="352" width="8" height="70" fill={t.accent} />
        </g>
      )}

      {/* línea de tierra */}
      <rect x="0" y="480" width="800" height="120" fill={t.ground} opacity={shape === 3 ? 0 : 1} />
      <rect x="0" y="478" width="800" height="2" fill={t.accent} opacity="0.4" />
    </svg>
  );
}

interface Props {
  project: Pick<Project, 'title' | 'image' | 'shape' | 'tone'>;
  /** Dibujo a mostrar si no hay `image`. Por defecto, el alzado. */
  view?: DrawingView;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Idioma de los textos de los dibujos (planta, sección, materiales). */
  lang?: Lang;
  /** 'contain' para ver la foto completa (p. ej. en pantalla completa). */
  fit?: 'cover' | 'contain';
}

export default function ProjectVisual({
  project,
  view = 'alzado',
  alt,
  className = '',
  sizes = '(min-width: 768px) 50vw, 100vw',
  priority,
  fit = 'cover',
  lang,
}: Props) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {project.image ? (
        <Image
          src={project.image}
          alt={alt ?? project.title}
          fill
          sizes={sizes}
          priority={priority}
          className={fit === 'contain' ? 'object-contain' : 'object-cover'}
        />
      ) : view === 'alzado' ? (
        <Elevation shape={project.shape} tone={project.tone} />
      ) : (
        <Drawing view={view} shape={project.shape} tone={project.tone} lang={lang} />
      )}
    </div>
  );
}
