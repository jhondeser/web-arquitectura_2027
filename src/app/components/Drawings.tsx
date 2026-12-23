import type { Project, ProjectTone } from '@/app/types/project';
import { defaultLang, type Lang } from '@/app/i18n/config';
import { getDict, type Dict } from '@/app/i18n/dict';

type DrawingText = Dict['drawings'];

/**
 * Dibujos técnicos generativos (planta, sección, materiales) para rellenar
 * la galería mientras un proyecto no tenga fotos reales.
 */

export const tones: Record<ProjectTone, { sky: string; wall: string; shade: string; accent: string; ground: string }> = {
  cal: { sky: '#e9e4dc', wall: '#faf8f4', shade: '#d6cfc4', accent: '#b5532e', ground: '#8c877f' },
  piedra: { sky: '#d6cfc4', wall: '#ebe5da', shade: '#b9b0a2', accent: '#2b2a27', ground: '#6f6a62' },
  hormigon: { sky: '#cfcbc4', wall: '#a8a39b', shade: '#7d786f', accent: '#1a1917', ground: '#4a4743' },
  madera: { sky: '#e2d8c8', wall: '#a07850', shade: '#7a5a3a', accent: '#f4f1ec', ground: '#5c4a36' },
  terracota: { sky: '#ecd9cc', wall: '#c9714b', shade: '#96421f', accent: '#f4f1ec', ground: '#5e3320' },
};

const INK = '#1a1917';
const PAPER = '#f4f1ec';

type Rect = [number, number, number, number, string]; // x, y, w, h, nombre

/* Distribuciones de planta según la variante del proyecto */
const plans: Record<Project['shape'], Rect[]> = {
  0: [
    [120, 140, 260, 200, 'Salón'],
    [380, 140, 160, 200, 'Cocina'],
    [540, 140, 140, 120, 'Baño'],
    [540, 260, 140, 200, 'Dormitorio'],
    [120, 340, 260, 120, 'Patio'],
    [380, 340, 160, 120, 'Estudio'],
  ],
  1: [
    [140, 120, 220, 170, 'Salón'],
    [360, 120, 160, 170, 'Comedor'],
    [520, 120, 140, 170, 'Cocina'],
    [140, 290, 180, 190, 'Dormitorio'],
    [320, 290, 120, 190, 'Baño'],
    [440, 290, 220, 190, 'Dormitorio'],
  ],
  2: [
    [100, 140, 600, 200, 'Espacio abierto'],
    [100, 340, 150, 130, 'Sala A'],
    [250, 340, 150, 130, 'Sala B'],
    [400, 340, 130, 130, 'Office'],
    [530, 340, 170, 130, 'Aseos'],
  ],
  3: [
    [100, 130, 240, 140, 'Estar'],
    [340, 130, 200, 140, 'Cocina'],
    [220, 270, 240, 120, 'Dormitorio'],
    [460, 270, 160, 120, 'Baño'],
    [340, 390, 280, 100, 'Terraza'],
  ],
};

function Plan({ shape, tone, text }: { shape: Project['shape']; tone: ProjectTone; text: DrawingText }) {
  const t = tones[tone];
  const rooms = plans[shape];
  const minX = Math.min(...rooms.map((r) => r[0]));
  const maxX = Math.max(...rooms.map((r) => r[0] + r[2]));
  const maxY = Math.max(...rooms.map((r) => r[1] + r[3]));

  return (
    <>
      <rect width="800" height="600" fill={PAPER} />
      <g opacity="0.07" stroke={INK}>
        {Array.from({ length: 17 }, (_, i) => <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="600" />)}
        {Array.from({ length: 13 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 50} x2="800" y2={i * 50} />)}
      </g>
      {rooms.map(([x, y, w, h, name], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill={i === 0 ? t.shade : 'none'} opacity={i === 0 ? 0.35 : 1} />
          <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth="7" />
          <text x={x + w / 2} y={y + h / 2} textAnchor="middle" fontSize="13" letterSpacing="3" fill={INK} fontFamily="sans-serif">
            {(text.rooms[name] ?? name).toUpperCase()}
          </text>
          <text x={x + w / 2} y={y + h / 2 + 18} textAnchor="middle" fontSize="11" fill={t.ground} fontFamily="sans-serif">
            {Math.round((w * h) / 2600)} m²
          </text>
          {/* puerta: hueco + arco */}
          <rect x={x + 18} y={y + h - 4} width="36" height="8" fill={PAPER} />
          <path d={`M ${x + 18} ${y + h} A 36 36 0 0 1 ${x + 54} ${y + h - 36}`} fill="none" stroke={INK} strokeWidth="1" />
          <line x1={x + 54} y1={y + h} x2={x + 54} y2={y + h - 36} stroke={INK} strokeWidth="1.5" />
        </g>
      ))}
      {/* cota general */}
      <line x1={minX} y1={maxY + 40} x2={maxX} y2={maxY + 40} stroke={t.accent} strokeWidth="1" />
      <line x1={minX} y1={maxY + 32} x2={minX} y2={maxY + 48} stroke={t.accent} />
      <line x1={maxX} y1={maxY + 32} x2={maxX} y2={maxY + 48} stroke={t.accent} />
      <text x={(minX + maxX) / 2} y={maxY + 34} textAnchor="middle" fontSize="11" fill={t.accent} fontFamily="sans-serif">
        {((maxX - minX) / 40).toFixed(2)} m
      </text>
      {/* norte */}
      <g transform="translate(730 70)">
        <circle r="22" fill="none" stroke={INK} />
        <path d="M0 -18 L7 10 L0 4 L-7 10 Z" fill={INK} />
        <text y="40" textAnchor="middle" fontSize="11" fill={INK} fontFamily="sans-serif">N</text>
      </g>
    </>
  );
}

function Section({ shape, tone, text }: { shape: Project['shape']; tone: ProjectTone; text: DrawingText }) {
  const t = tones[tone];
  const levels = shape === 1 ? 3 : shape === 3 ? 1 : 2;
  const floorH = shape === 2 ? 150 : 110;
  const top = 470 - levels * floorH;
  const roof =
    shape === 2
      ? `M140 ${top} L260 ${top - 70} L260 ${top} L380 ${top - 70} L380 ${top} L500 ${top - 70} L500 ${top} L620 ${top - 70} L620 ${top} Z`
      : shape === 1
        ? `M170 ${top} L400 ${top - 80} L630 ${top} Z`
        : `M130 ${top - 14} L670 ${top - 14} L670 ${top} L130 ${top} Z`;

  return (
    <>
      <rect width="800" height="600" fill={t.sky} />
      {/* rayos de sol */}
      {[0, 1, 2].map((i) => (
        <line key={i} x1={720 - i * 40} y1="40" x2={420 - i * 90} y2="470" stroke={t.accent} strokeWidth="1" strokeDasharray="6 8" opacity="0.6" />
      ))}
      {/* terreno con trama */}
      <rect x="0" y="470" width="800" height="130" fill={t.shade} />
      <g stroke={INK} opacity="0.25">
        {Array.from({ length: 30 }, (_, i) => <line key={i} x1={i * 30} y1="600" x2={i * 30 + 60} y2="470" />)}
      </g>
      <rect x="0" y="468" width="800" height="4" fill={INK} />
      {/* volumen cortado */}
      <rect x="150" y={top} width="500" height={levels * floorH} fill={t.wall} />
      {Array.from({ length: levels + 1 }, (_, i) => (
        <rect key={i} x="140" y={top + i * floorH - 6} width="520" height="12" fill={INK} />
      ))}
      <rect x="140" y={top} width="14" height={levels * floorH} fill={INK} />
      <rect x="646" y={top} width="14" height={levels * floorH} fill={INK} />
      <path d={roof} fill={INK} />
      {/* huecos y personas para escala */}
      {Array.from({ length: levels }, (_, i) => (
        <g key={i}>
          <rect x="646" y={top + i * floorH + 25} width="14" height={floorH - 50} fill={t.sky} />
          <g transform={`translate(${260 + i * 90} ${top + (i + 1) * floorH - 6})`} fill={INK}>
            <circle cx="0" cy="-62" r="7" />
            <rect x="-6" y="-54" width="12" height="32" rx="4" />
            <rect x="-5" y="-24" width="4" height="24" />
            <rect x="1" y="-24" width="4" height="24" />
          </g>
        </g>
      ))}
      <text x="40" y="60" fontSize="12" letterSpacing="4" fill={INK} fontFamily="sans-serif">{text.section}</text>
    </>
  );
}

function Materials({ tone, text }: { tone: ProjectTone; text: DrawingText }) {
  const t = tones[tone];
  const swatches: { label: string; fill: string; pattern?: 'wood' | 'stone' | 'tile' }[] = [
    { label: text.materials[0], fill: t.wall },
    { label: text.materials[1], fill: '#a07850', pattern: 'wood' },
    { label: text.materials[2], fill: '#d6cfc4', pattern: 'stone' },
    { label: text.materials[3], fill: t.accent === '#f4f1ec' ? t.shade : t.accent, pattern: 'tile' },
  ];
  const pos = [
    [80, 80, 300, 260],
    [400, 80, 320, 160],
    [400, 290, 150, 230],
    [570, 290, 150, 230],
  ];

  return (
    <>
      <defs>
        <pattern id="wood" width="800" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 7 Q 200 2 400 8 T 800 6" fill="none" stroke="#5c4a36" strokeOpacity="0.35" />
        </pattern>
        <pattern id="stone" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="6" r="1.4" fill="#6f6a62" opacity="0.5" />
          <circle cx="17" cy="15" r="1" fill="#6f6a62" opacity="0.4" />
          <circle cx="10" cy="20" r="0.8" fill="#6f6a62" opacity="0.4" />
        </pattern>
        <pattern id="tile" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill="none" stroke={PAPER} strokeOpacity="0.5" strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="800" height="600" fill={PAPER} />
      {swatches.map((s, i) => {
        const [x, y, w, h] = pos[i];
        return (
          <g key={s.label}>
            <rect x={x} y={y} width={w} height={h} fill={s.fill} />
            {s.pattern && <rect x={x} y={y} width={w} height={h} fill={`url(#${s.pattern})`} />}
            <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeOpacity="0.15" />
            <text x={x} y={y + h + 22} fontSize="11" letterSpacing="3" fill={INK} fontFamily="sans-serif">
              0{i + 1} · {s.label.toUpperCase()}
            </text>
          </g>
        );
      })}
      <rect x="80" y="390" width="300" height="130" fill={t.shade} />
      <text x="96" y="468" fontSize="34" fill={INK} fontFamily="serif" fontStyle="italic">{text.palette}</text>
    </>
  );
}

export function Drawing({
  view,
  shape,
  tone,
  lang = defaultLang,
}: {
  view: 'planta' | 'seccion' | 'materiales';
  shape: Project['shape'];
  tone: ProjectTone;
  lang?: Lang;
}) {
  const text = getDict(lang).drawings;
  return (
    <svg
      viewBox="0 0 800 600"
      // La sección puede recortarse; planta y materiales se muestran completos
      preserveAspectRatio={view === 'seccion' ? 'xMidYMid slice' : 'xMidYMid meet'}
      className="w-full h-full"
      style={{ background: view === 'seccion' ? tones[tone].sky : PAPER }}
      aria-hidden="true"
    >
      {view === 'planta' && <Plan shape={shape} tone={tone} text={text} />}
      {view === 'seccion' && <Section shape={shape} tone={tone} text={text} />}
      {view === 'materiales' && <Materials tone={tone} text={text} />}
    </svg>
  );
}
