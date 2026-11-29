export type PatternKind =
  | 'vest'
  | 'top'
  | 'plain-waist'
  | 'princess-dress'
  | 'split-front'
  | 'dartless-front'
  | 'split-back'
  | 'seamless-back'
  | 'corset-darts'
  | 'plain-skirt'
  | 'gored-skirt'
  | 'sleeve-lining'
  | 'mermaid-skirt'
  | 'wrap-skirt'
  | 'half-circle-skirt'
  | 'flared-skirt'
  | 'pleated-skirt'
  | 'one-dart-skirt'
  | 'two-dart-skirt'
  | 'classic-trousers'
  | 'jeans'
  | 'yoke-blouse'
  | 'classic-shirt'
  | 'slim-fit-shirt'
  | 'night-dress'
  | 'french-dress'
  | 'tailored-jacket'
  | 'flare-jacket'
  | 'tailored-sleeve'
  | 'kimono-sleeve'
  | 'raglan-sleeve'
  | 'tulip-sleeve'
  | 'cowl-collar'
  | 'neru-collar'
  | 'peter-pan-collar'
  | 'hood';

export interface PatternMeasure {
  id: string;
  label: string;
  initial: number;
  min: number;
  max: number;
  step: number;
  options?: readonly number[];
}

export interface PatternOption {
  id: PatternKind;
  title: string;
  description: string;
  category: 'Cuerpos y vestidos' | 'Faldas' | 'Mangas' | 'Pantalones' | 'Cuellos y complementos';
  measures: readonly PatternMeasure[];
}

export interface PatternShape {
  width: number;
  height: number;
  paths: Array<{ d: string; kind: 'outline' | 'detail' }>;
  labels: Array<{ x: number; y: number; text: string }>;
}

const bodiceMeasures: PatternMeasure[] = [
  { id: 'bust', label: 'Contorno de pecho', initial: 92, min: 60, max: 160, step: 1 },
  { id: 'waist', label: 'Contorno de cintura', initial: 72, min: 45, max: 140, step: 1 },
  { id: 'hip', label: 'Contorno de cadera', initial: 98, min: 60, max: 170, step: 1 },
  { id: 'backLength', label: 'Largo de espalda', initial: 42, min: 25, max: 75, step: 0.5 },
  { id: 'frontLength', label: 'Largo delantero', initial: 44, min: 25, max: 80, step: 0.5 },
  { id: 'shoulderWidth', label: 'Ancho de hombros', initial: 38, min: 20, max: 60, step: 0.5 },
  { id: 'waistToHip', label: 'Cintura a cadera', initial: 20, min: 10, max: 40, step: 0.5 },
];

const skirtMeasures: PatternMeasure[] = [
  { id: 'waist', label: 'Contorno de cintura', initial: 72, min: 45, max: 140, step: 1 },
  { id: 'hip', label: 'Contorno de cadera', initial: 98, min: 60, max: 170, step: 1 },
  { id: 'waistToHip', label: 'Cintura a cadera', initial: 20, min: 10, max: 40, step: 0.5 },
  { id: 'skirtLength', label: 'Largo de falda', initial: 75, min: 20, max: 140, step: 1 },
];

const sleeveMeasures: PatternMeasure[] = [
  { id: 'upperArm', label: 'Contorno de brazo', initial: 32, min: 18, max: 70, step: 0.5 },
  { id: 'elbow', label: 'Contorno de codo', initial: 28, min: 15, max: 60, step: 0.5 },
  { id: 'wrist', label: 'Contorno de muñeca/mano', initial: 20, min: 12, max: 45, step: 0.5 },
  { id: 'armhole', label: 'Contorno de sisa', initial: 46, min: 25, max: 90, step: 0.5 },
  { id: 'shoulderToElbow', label: 'Hombro a codo', initial: 33, min: 15, max: 65, step: 0.5 },
  { id: 'sleeveLength', label: 'Largo de manga', initial: 58, min: 25, max: 100, step: 0.5 },
];

const trouserMeasures: PatternMeasure[] = [
  { id: 'waist', label: 'Contorno de cintura', initial: 72, min: 45, max: 140, step: 1 },
  { id: 'hip', label: 'Contorno de cadera', initial: 98, min: 60, max: 170, step: 1 },
  { id: 'hipDepth', label: 'Altura de cadera', initial: 18, min: 10, max: 35, step: 0.5 },
  { id: 'crotchHeight', label: 'Alto de tiro', initial: 27, min: 15, max: 45, step: 0.5 },
  { id: 'pantLength', label: 'Largo de pantalón', initial: 105, min: 50, max: 150, step: 1 },
  { id: 'knee', label: 'Contorno de rodilla', initial: 42, min: 25, max: 80, step: 1 },
  { id: 'hem', label: 'Contorno de bota', initial: 38, min: 20, max: 80, step: 1 },
];

const collarMeasures: PatternMeasure[] = [
  { id: 'neckline', label: 'Contorno de cuello', initial: 37, min: 25, max: 60, step: 0.5 },
  { id: 'collarWidth', label: 'Ancho de cuello', initial: 6, min: 2, max: 18, step: 0.5 },
  { id: 'collarDepth', label: 'Caída de cuello', initial: 7, min: 2, max: 25, step: 0.5 },
];

const jacketMeasures: PatternMeasure[] = [
  ...bodiceMeasures,
  { id: 'jacketLength', label: 'Largo de chaqueta', initial: 62, min: 35, max: 110, step: 1 },
  { id: 'lapelWidth', label: 'Ancho de solapa', initial: 7, min: 3, max: 16, step: 0.5 },
];

export const patternOptions: readonly PatternOption[] = [
  {
    id: 'vest',
    title: 'Chaleco clásico',
    description: 'Patrón base con espalda, dos delanteros, sisas y bolsillo.',
    category: 'Cuerpos y vestidos',
    measures: [
      { id: 'chest', label: 'Contorno de pecho', initial: 96, min: 60, max: 160, step: 1 },
      { id: 'backLength', label: 'Largo de espalda', initial: 44, min: 25, max: 90, step: 1 },
      { id: 'backWidth', label: 'Ancho de espalda', initial: 44, min: 20, max: 80, step: 1 },
    ],
  },
  {
    id: 'top',
    title: 'Top básico',
    description: 'Delantero y espalda configurables con medidas corporales.',
    category: 'Cuerpos y vestidos',
    measures: [
      { id: 'bust', label: 'Contorno de pecho', initial: 90, min: 60, max: 160, step: 1 },
      { id: 'waist', label: 'Contorno de cintura', initial: 70, min: 45, max: 140, step: 1 },
      { id: 'hip', label: 'Contorno de cadera', initial: 94, min: 60, max: 170, step: 1 },
      { id: 'backLength', label: 'Largo de espalda', initial: 25, min: 15, max: 60, step: 0.5 },
      { id: 'frontLength', label: 'Largo delantero', initial: 40, min: 20, max: 70, step: 0.5 },
      { id: 'shoulderWidth', label: 'Ancho de sisa', initial: 38, min: 20, max: 60, step: 0.5 },
    ],
  },
  {
    id: 'plain-waist',
    title: 'Corpiño base',
    description: 'Base entallada con pinzas delanteras, espalda y línea de cadera.',
    category: 'Cuerpos y vestidos',
    measures: bodiceMeasures,
  },
  {
    id: 'princess-dress',
    title: 'Vestido de costadillos',
    description: 'Corpiño dividido en costadillos y prolongado hasta el bajo.',
    category: 'Cuerpos y vestidos',
    measures: [
      ...bodiceMeasures,
      { id: 'dressLength', label: 'Largo total (cuello a bajo)', initial: 120, min: 60, max: 180, step: 1 },
    ],
  },
  {
    id: 'split-front',
    title: 'Corpiño con delantero partido',
    description: 'Delantero base dividido desde la pinza hasta el hombro.',
    category: 'Cuerpos y vestidos',
    measures: bodiceMeasures,
  },
  {
    id: 'dartless-front',
    title: 'Corpiño delantero sin pinzas',
    description: 'Entalle repartido en curvas del centro delantero y costado.',
    category: 'Cuerpos y vestidos',
    measures: bodiceMeasures,
  },
  {
    id: 'split-back',
    title: 'Corpiño con espalda partida',
    description: 'Espalda y costadillo separados; conservar el ajuste en cintura.',
    category: 'Cuerpos y vestidos',
    measures: bodiceMeasures,
  },
  {
    id: 'seamless-back',
    title: 'Corpiño con espalda al doblez',
    description: 'Espalda de una pieza para cortar sobre el doblez de la tela.',
    category: 'Cuerpos y vestidos',
    measures: bodiceMeasures,
  },
  {
    id: 'corset-darts',
    title: 'Corpiño con pinzas de corsé',
    description: 'Delantero con dos pinzas de entalle y ajuste en cadera.',
    category: 'Cuerpos y vestidos',
    measures: bodiceMeasures,
  },
  {
    id: 'plain-skirt',
    title: 'Falda lisa',
    description: 'Delantero y espalda con amplitud graduable hacia el bajo.',
    category: 'Faldas',
    measures: skirtMeasures,
  },
  {
    id: 'gored-skirt',
    title: 'Falda de nesgas',
    description: 'Panel repetido de cinco, siete, nueve u once nesgas.',
    category: 'Faldas',
    measures: [
      ...skirtMeasures,
      {
        id: 'goreCount',
        label: 'Número de nesgas',
        initial: 7,
        min: 5,
        max: 11,
        step: 2,
        options: [5, 7, 9, 11],
      },
    ],
  },
  {
    id: 'sleeve-lining',
    title: 'Forro de manga',
    description: 'Manga base ajustable en brazo, codo, puño y largo.',
    category: 'Mangas',
    measures: sleeveMeasures,
  },
  {
    id: 'mermaid-skirt',
    title: 'Falda sirena',
    description: 'Base entallada hasta la rodilla con vuelo en el bajo.',
    category: 'Faldas',
    measures: [
      ...skirtMeasures,
      { id: 'flareStart', label: 'Cintura a inicio del vuelo', initial: 55, min: 25, max: 120, step: 1 },
    ],
  },
  {
    id: 'wrap-skirt',
    title: 'Falda envolvente',
    description: 'Delantero cruzado con amplitud de cruce ajustable.',
    category: 'Faldas',
    measures: [
      ...skirtMeasures,
      { id: 'overlap', label: 'Ancho de cruce', initial: 25, min: 5, max: 70, step: 1 },
    ],
  },
  {
    id: 'half-circle-skirt',
    title: 'Falda media campana',
    description: 'Paneles con vuelo circular a partir de la línea de cintura.',
    category: 'Faldas',
    measures: skirtMeasures,
  },
  {
    id: 'flared-skirt',
    title: 'Falda con vuelo',
    description: 'Falda base abierta y ampliada hacia el ruedo.',
    category: 'Faldas',
    measures: [
      ...skirtMeasures,
      { id: 'hemWidth', label: 'Ancho de ruedo por panel', initial: 125, min: 60, max: 300, step: 1 },
    ],
  },
  {
    id: 'pleated-skirt',
    title: 'Falda con tres pliegues',
    description: 'Delantero con tres pliegues marcados y espalda base.',
    category: 'Faldas',
    measures: [
      ...skirtMeasures,
      { id: 'pleatDepth', label: 'Profundidad de pliegue', initial: 13, min: 4, max: 30, step: 0.5 },
    ],
  },
  {
    id: 'classic-trousers',
    title: 'Pantalón clásico',
    description: 'Delantero y espalda con líneas de cadera, tiro, rodilla y bota.',
    category: 'Pantalones',
    measures: trouserMeasures,
  },
  {
    id: 'jeans',
    title: 'Pantalón tipo jean',
    description: 'Silueta ajustada con canesú, bragueta y bolsillos esquemáticos.',
    category: 'Pantalones',
    measures: [
      ...trouserMeasures,
      { id: 'yokeDepth', label: 'Profundidad de canesú', initial: 8, min: 3, max: 20, step: 0.5 },
    ],
  },
  {
    id: 'yoke-blouse',
    title: 'Blusa con almilla',
    description: 'Cuerpo con canesú y cuello camisero como piezas de referencia.',
    category: 'Cuerpos y vestidos',
    measures: bodiceMeasures,
  },
  {
    id: 'night-dress',
    title: 'Vestido de noche',
    description: 'Corpiño entallado y falda larga con vuelo.',
    category: 'Cuerpos y vestidos',
    measures: [
      ...bodiceMeasures,
      { id: 'dressLength', label: 'Largo total (cuello a bajo)', initial: 145, min: 70, max: 190, step: 1 },
      { id: 'hemWidth', label: 'Ancho de ruedo por panel', initial: 150, min: 70, max: 320, step: 1 },
    ],
  },
  {
    id: 'french-dress',
    title: 'Vestido corte francés',
    description: 'Vestido con corte bajo el busto y falda ligeramente evasé.',
    category: 'Cuerpos y vestidos',
    measures: [
      ...bodiceMeasures,
      { id: 'dressLength', label: 'Largo total (cuello a bajo)', initial: 115, min: 60, max: 180, step: 1 },
    ],
  },
  {
    id: 'tailored-jacket',
    title: 'Chaqueta cuello sastre',
    description: 'Cuerpo entallado con quiebre de solapa y largo de chaqueta.',
    category: 'Cuerpos y vestidos',
    measures: jacketMeasures,
  },
  {
    id: 'tailored-sleeve',
    title: 'Manga sastre',
    description: 'Manga de dos piezas con aplomo y articulación en el codo.',
    category: 'Mangas',
    measures: sleeveMeasures,
  },
  {
    id: 'kimono-sleeve',
    title: 'Manga kimono',
    description: 'Manga integrada al cuerpo con caída desde el hombro.',
    category: 'Mangas',
    measures: [
      ...sleeveMeasures,
      { id: 'shoulderExtension', label: 'Extensión de hombro', initial: 18, min: 5, max: 45, step: 0.5 },
    ],
  },
  {
    id: 'raglan-sleeve',
    title: 'Manga ranglán',
    description: 'Delantero, espalda y manga separados por costuras diagonales.',
    category: 'Mangas',
    measures: sleeveMeasures,
  },
  {
    id: 'tulip-sleeve',
    title: 'Manga tulipán',
    description: 'Dos piezas curvas superpuestas que forman la copa.',
    category: 'Mangas',
    measures: sleeveMeasures,
  },
  {
    id: 'cowl-collar',
    title: 'Cuello cascada',
    description: 'Pieza amplia con caída drapeada desde el escote.',
    category: 'Cuellos y complementos',
    measures: collarMeasures,
  },
  {
    id: 'neru-collar',
    title: 'Cuello nerú',
    description: 'Cuello recto bajo con unión frontal.',
    category: 'Cuellos y complementos',
    measures: collarMeasures,
  },
  {
    id: 'peter-pan-collar',
    title: 'Cuello bebé',
    description: 'Dos piezas simétricas redondeadas para el escote.',
    category: 'Cuellos y complementos',
    measures: collarMeasures,
  },
  {
    id: 'hood',
    title: 'Capota',
    description: 'Dos piezas laterales con costura central y abertura de rostro.',
    category: 'Cuellos y complementos',
    measures: [
      { id: 'headCircumference', label: 'Contorno de cabeza', initial: 56, min: 40, max: 70, step: 1 },
      { id: 'hoodDepth', label: 'Profundidad de capota', initial: 32, min: 15, max: 55, step: 0.5 },
      { id: 'neckline', label: 'Ancho de escote', initial: 37, min: 25, max: 60, step: 0.5 },
    ],
  },
  {
    id: 'one-dart-skirt',
    title: 'Falda base de una pinza',
    description: 'Delantero y espalda con una pinza de entalle por pieza.',
    category: 'Faldas',
    measures: skirtMeasures,
  },
  {
    id: 'two-dart-skirt',
    title: 'Falda base de dos pinzas',
    description: 'Base con dos pinzas para distribuir el entalle delantero y trasero.',
    category: 'Faldas',
    measures: skirtMeasures,
  },
  {
    id: 'classic-shirt',
    title: 'Camisa clásica',
    description: 'Cuerpo de camisa con abertura central y línea de botones.',
    category: 'Cuerpos y vestidos',
    measures: [
      ...bodiceMeasures,
      { id: 'shirtLength', label: 'Largo de camisa', initial: 68, min: 40, max: 110, step: 1 },
    ],
  },
  {
    id: 'slim-fit-shirt',
    title: 'Camisa slim-fit',
    description: 'Cuerpo de camisa entallado con abertura y línea de botones.',
    category: 'Cuerpos y vestidos',
    measures: [
      ...bodiceMeasures,
      { id: 'shirtLength', label: 'Largo de camisa', initial: 68, min: 40, max: 110, step: 1 },
    ],
  },
  {
    id: 'flare-jacket',
    title: 'Chaqueta con corte de vuelo',
    description: 'Chaqueta con cuerpo entallado y línea de corte hacia el bajo.',
    category: 'Cuerpos y vestidos',
    measures: jacketMeasures,
  },
];

export function createInitialMeasurements(): Record<PatternKind, Record<string, number>> {
  return Object.fromEntries(
    patternOptions.map((option) => [
      option.id,
      Object.fromEntries(option.measures.map((measure) => [measure.id, measure.initial])),
    ]),
  ) as Record<PatternKind, Record<string, number>>;
}

export function createPatternShape(
  kind: PatternKind,
  measures: Record<string, number>,
): PatternShape {
  switch (kind) {
    case 'vest':
      return createVestShape(measures);
    case 'top':
      return createTopShape(measures);
    case 'plain-skirt':
      return createPlainSkirtShape(measures);
    case 'gored-skirt':
      return createGoredSkirtShape(measures);
    case 'sleeve-lining':
      return createSleeveShape(measures);
    case 'mermaid-skirt':
    case 'wrap-skirt':
    case 'half-circle-skirt':
    case 'flared-skirt':
    case 'pleated-skirt':
    case 'one-dart-skirt':
    case 'two-dart-skirt':
      return createSkirtVariantShape(kind, measures);
    case 'classic-trousers':
    case 'jeans':
      return createTrouserShape(kind, measures);
    case 'tailored-sleeve':
    case 'kimono-sleeve':
    case 'raglan-sleeve':
    case 'tulip-sleeve':
      return createSleeveVariantShape(kind, measures);
    case 'cowl-collar':
    case 'neru-collar':
    case 'peter-pan-collar':
      return createCollarShape(kind, measures);
    case 'hood':
      return createHoodShape(measures);
    default:
      return createBodiceShape(kind, measures);
  }
}

function createVestShape(measures: Record<string, number>): PatternShape {
  const scale = 6;
  const chest = measures.chest * scale;
  const bodyLength = (measures.backLength + 12) * scale;
  const backWidth = Math.max(measures.backWidth * scale, chest * 0.37);
  const frontWidth = Math.max(chest * 0.39, 170);
  const margin = 52;
  const gap = 48;
  const width = Math.ceil(margin * 2 + backWidth + gap * 2 + frontWidth * 2);
  const height = Math.ceil(bodyLength + margin * 2 + 40);
  const top = margin;
  const hem = top + bodyLength;
  const backX = margin;
  const frontX = backX + backWidth + gap;
  const secondFrontX = frontX + frontWidth + gap;
  const neckWidth = Math.min(backWidth * 0.18, 54);
  const neckDepth = Math.min(bodyLength * 0.1, 24);
  const shoulder = Math.min(backWidth * 0.3, 92);
  const backSideY = top + bodyLength * 0.33;
  const frontSideY = top + bodyLength * 0.3;
  const waistY = top + bodyLength * 0.62;
  const frontNeckY = top + bodyLength * 0.24;
  const frontNeckX = frontWidth * 0.58;
  const frontShoulderX = frontWidth * 0.82;
  const frontPiecePath = (x: number) =>
    `M ${x + 16} ${frontNeckY} L ${x + frontNeckX} ${top + 24} L ${x + frontShoulderX} ${top + 32} C ${x + frontWidth * 0.9} ${top + 48} ${x + frontWidth * 1.04} ${frontSideY - 12} ${x + frontWidth} ${frontSideY} L ${x + frontWidth * 0.94} ${waistY} L ${x + frontWidth} ${hem} L ${x + 16} ${hem} Z`;

  return {
    width,
    height,
    paths: [
      {
        kind: 'outline',
        d: `M ${backX + 16} ${top + neckDepth} Q ${backX + 18} ${top + 4} ${backX + neckWidth} ${top + 4} L ${backX + shoulder} ${top + 18} C ${backX + shoulder + (backWidth - shoulder) * 0.4} ${top + 44} ${backX + backWidth * 0.96} ${backSideY - 12} ${backX + backWidth} ${backSideY + 18} L ${backX + backWidth * 0.94} ${waistY} L ${backX + backWidth} ${hem} L ${backX + 16} ${hem} Z`,
      },
      { kind: 'outline', d: frontPiecePath(frontX) },
      { kind: 'outline', d: frontPiecePath(secondFrontX) },
      {
        kind: 'detail',
        d: `M ${backX + neckWidth} ${top + 4} Q ${backX + (neckWidth + shoulder) * 0.5} ${top + 11} ${backX + shoulder} ${top + 18}`,
      },
      {
        kind: 'detail',
        d: `M ${frontX + 42} ${top + bodyLength * 0.56} L ${frontX + 42} ${top + bodyLength * 0.73} L ${frontX + 108} ${top + bodyLength * 0.56} Z M ${frontX + 42} ${top + bodyLength * 0.56} L ${frontX + 108} ${top + bodyLength * 0.56}`,
      },
      {
        kind: 'detail',
        d: `M ${frontX + 25} ${top + 72} L ${frontX + 25} ${hem - 34}`,
      },
    ],
    labels: [
      { x: backX + backWidth * 0.35, y: hem + 26, text: 'ESPALDA' },
      { x: frontX + frontWidth, y: hem + 26, text: 'DELANTEROS (x2)' },
    ],
  };
}

function createTopShape(measures: Record<string, number>): PatternShape {
  const scale = 5;
  const bust = measures.bust * scale;
  const waist = measures.waist * scale;
  const hip = measures.hip * scale;
  const backLength = measures.backLength * scale;
  const frontLength = measures.frontLength * scale;
  const shoulderWidth = measures.shoulderWidth * scale;
  const margin = 50;
  const gap = 80;
  const panelWidth = Math.max(bust * 0.34, hip * 0.3, 170);
  const bodyHeight = Math.max(backLength, frontLength) + 70;
  const top = margin;
  const hem = margin + bodyHeight;
  const bustY = top + Math.min(backLength, frontLength) * 0.72;
  const waistY = Math.min(Math.max(top + backLength + 35, bustY + 55), hem - 30);
  const hipY = Math.min(hem - 15, waistY + 70);
  const waistInset = Math.min(Math.max((bust - waist) * 0.12, 12), panelWidth * 0.16);
  const hipOutset = Math.min(Math.max((hip - bust) * 0.1, 0), panelWidth * 0.12);
  const pieceWidth = panelWidth + hipOutset;
  const frontX = margin + pieceWidth + gap;
  const width = Math.ceil(margin * 2 + pieceWidth * 2 + gap);
  const height = Math.ceil(bodyHeight + margin * 2 + 40);
  const shoulderX = Math.min(shoulderWidth * 0.5, panelWidth * 0.62);
  const outline = (x: number, isFront: boolean) => {
    const neckY = top + (isFront ? Math.min(frontLength * 0.25, 55) : 12);
    const sideBustX = x + panelWidth;
    const sideWaistX = sideBustX - waistInset;
    const sideHipX = sideBustX + hipOutset;
    const bustToWaist = waistY - (bustY + 20);
    const waistToHip = hipY - waistY;
    return `M ${x + 20} ${neckY} Q ${x + panelWidth * 0.22} ${neckY + 6} ${x + shoulderX} ${top + 22} L ${x + shoulderX + 8} ${top + 30} C ${x + shoulderX + (panelWidth - shoulderX) * 0.42} ${top + 48} ${sideBustX} ${bustY - 8} ${sideBustX} ${bustY + 20} C ${sideBustX} ${bustY + bustToWaist * 0.35} ${sideWaistX} ${waistY - bustToWaist * 0.2} ${sideWaistX} ${waistY} C ${sideWaistX} ${waistY + waistToHip * 0.3} ${sideHipX} ${waistY + waistToHip * 0.8} ${sideHipX} ${hipY} L ${sideHipX} ${hem} L ${x + 20} ${hem} Z`;
  };
  const darts = (x: number) =>
    `M ${x + panelWidth * 0.58 - 7} ${bustY + 22} L ${x + panelWidth * 0.58} ${waistY} L ${x + panelWidth * 0.58 + 7} ${bustY + 22} M ${x + panelWidth * 0.76 - 7} ${bustY + 22} L ${x + panelWidth * 0.76} ${waistY} L ${x + panelWidth * 0.76 + 7} ${bustY + 22}`;

  return {
    width,
    height,
    paths: [
      { kind: 'outline', d: outline(margin, false) },
      { kind: 'outline', d: outline(frontX, true) },
      {
        kind: 'detail',
        d: `${darts(margin)} ${darts(frontX)}`,
      },
      {
        kind: 'detail',
        d: `M ${margin + 4} ${hipY} L ${margin + panelWidth - 4} ${hipY} M ${frontX + 4} ${hipY} L ${frontX + panelWidth - 4} ${hipY}`,
      },
    ],
    labels: [
      { x: margin + pieceWidth / 2, y: hem + 24, text: 'ESPALDA' },
      { x: frontX + pieceWidth / 2, y: hem + 24, text: 'DELANTERO' },
    ],
  };
}

type BodicePatternKind = Exclude<
  PatternKind,
  | 'vest'
  | 'top'
  | 'plain-skirt'
  | 'gored-skirt'
  | 'sleeve-lining'
  | 'mermaid-skirt'
  | 'wrap-skirt'
  | 'half-circle-skirt'
  | 'flared-skirt'
  | 'pleated-skirt'
  | 'one-dart-skirt'
  | 'two-dart-skirt'
  | 'classic-trousers'
  | 'jeans'
  | 'tailored-sleeve'
  | 'kimono-sleeve'
  | 'raglan-sleeve'
  | 'tulip-sleeve'
  | 'cowl-collar'
  | 'neru-collar'
  | 'peter-pan-collar'
  | 'hood'
>;

function createBodiceShape(
  kind: BodicePatternKind,
  measures: Record<string, number>,
): PatternShape {
  const scale = 5;
  const bust = measures.bust * scale;
  const waist = measures.waist * scale;
  const hip = measures.hip * scale;
  const backLength = measures.backLength * scale;
  const frontLength = measures.frontLength * scale;
  const waistToHip = measures.waistToHip * scale;
  const shoulder = measures.shoulderWidth * scale;
  const margin = 50;
  const gap = 70;
  const panelWidth = Math.max(bust * 0.33, hip * 0.29, 180);
  const dress = [
    'princess-dress',
    'night-dress',
    'french-dress',
  ].includes(kind);
  const bodyLength = dress
    ? measures.dressLength * scale
    : kind === 'tailored-jacket' || kind === 'flare-jacket'
      ? measures.jacketLength * scale
      : kind === 'classic-shirt' || kind === 'slim-fit-shirt'
      ? measures.shirtLength * scale
      : Math.max(backLength, frontLength) + waistToHip;
  const top = margin;
  const hem = top + bodyLength;
  const bustY = Math.min(top + Math.min(backLength, frontLength) * 0.72, hem - 100);
  const waistY = Math.min(
    Math.max(top + Math.max(backLength, frontLength), bustY + 70),
    hem - 25,
  );
  const hipY = Math.min(hem - 15, waistY + waistToHip);
  const waistInset = Math.min(
    Math.max((bust - waist) * (kind === 'slim-fit-shirt' ? 0.1 : 0.08), 12),
    panelWidth * 0.18,
  );
  const hipOutset = Math.min(Math.max((hip - waist) * 0.08, 0), panelWidth * 0.12);
  const hemSpread = dress
    ? measures.hemWidth
      ? Math.min(measures.hemWidth * scale * 0.16, panelWidth * 0.9)
      : panelWidth * 0.18
    : kind === 'flare-jacket'
      ? panelWidth * 0.18
      : hipOutset;
  const pieceWidth = panelWidth + Math.max(hipOutset, hemSpread);
  const frontX = margin + pieceWidth + gap;
  const width = Math.ceil(margin * 2 + pieceWidth * 2 + gap);
  const height = Math.ceil(bodyLength + margin * 2 + 48);
  const shoulderX = Math.min(shoulder * 0.5, panelWidth * 0.64);
  const neckX = 22;
  const backNeckY = top + 14;
  const frontNeckY = top + Math.min(frontLength * 0.25, 60);
  const frontDart = `M ${frontX + panelWidth * 0.56} ${waistY - 66} L ${frontX + panelWidth * 0.5} ${waistY} L ${frontX + panelWidth * 0.66} ${waistY - 66}`;
  const outline = (x: number, isFront: boolean) => {
    const neckY = isFront ? frontNeckY : backNeckY;
    const sideBustX = x + panelWidth;
    const sideWaistX = x + panelWidth - waistInset;
    const sideHipX = x + panelWidth + hipOutset;
    const sideHemX = x + panelWidth + hemSpread;
    const bustToWaist = waistY - (bustY + 25);
    const waistToHip = hipY - waistY;
    const hipToHem = hem - hipY;
    return `M ${x + neckX} ${neckY} Q ${x + panelWidth * 0.24} ${neckY + 8} ${x + shoulderX} ${top + 24} L ${x + shoulderX + 8} ${top + 32} C ${x + shoulderX + (panelWidth - shoulderX) * 0.42} ${top + 52} ${sideBustX} ${bustY - 8} ${sideBustX} ${bustY + 25} C ${sideBustX} ${bustY + 25 + bustToWaist * 0.35} ${sideWaistX} ${waistY - bustToWaist * 0.2} ${sideWaistX} ${waistY} C ${sideWaistX} ${waistY + waistToHip * 0.25} ${sideHipX} ${waistY + waistToHip * 0.8} ${sideHipX} ${hipY} C ${sideHipX} ${hipY + hipToHem * 0.2} ${sideHemX} ${hem - hipToHem * 0.2} ${sideHemX} ${hem} L ${x + neckX} ${hem} Z`;
  };
  const paths: PatternShape['paths'] = [
    { kind: 'outline', d: outline(margin, false) },
    { kind: 'outline', d: outline(frontX, true) },
    {
      kind: 'detail',
      d: `M ${margin + neckX} ${backNeckY} Q ${margin + panelWidth * 0.24} ${backNeckY + 8} ${margin + shoulderX} ${top + 24} M ${frontX + neckX} ${frontNeckY} Q ${frontX + panelWidth * 0.24} ${frontNeckY + 8} ${frontX + shoulderX} ${top + 24}`,
    },
  ];

  if (kind === 'plain-waist' || kind === 'split-front' || kind === 'split-back') {
    paths.push({ kind: 'detail', d: frontDart });
  }
  if (kind === 'corset-darts') {
    paths.push(
      { kind: 'detail', d: `M ${frontX + panelWidth * 0.37} ${waistY - 72} L ${frontX + panelWidth * 0.33} ${waistY} L ${frontX + panelWidth * 0.47} ${waistY - 72}` },
      { kind: 'detail', d: `M ${frontX + panelWidth * 0.7} ${waistY - 72} L ${frontX + panelWidth * 0.64} ${waistY} L ${frontX + panelWidth * 0.8} ${waistY - 72}` },
    );
  }
  if (kind === 'princess-dress') {
    paths.push(
      { kind: 'detail', d: `M ${frontX + panelWidth * 0.34} ${top + 25} C ${frontX + panelWidth * 0.3} ${bustY} ${frontX + panelWidth * 0.24} ${waistY} ${frontX + panelWidth * 0.2} ${hem}` },
      { kind: 'detail', d: `M ${frontX + panelWidth * 0.74} ${top + 32} C ${frontX + panelWidth * 0.78} ${bustY} ${frontX + panelWidth * 0.82} ${waistY} ${frontX + panelWidth * 0.84} ${hem}` },
      { kind: 'detail', d: `M ${margin + panelWidth * 0.3} ${waistY} L ${margin + panelWidth * 0.3} ${hem} M ${frontX} ${hem - 24} L ${frontX + panelWidth} ${hem - 24}` },
    );
  }
  if (kind === 'split-front') {
    paths.push({ kind: 'detail', d: `M ${frontX + 22} ${top + 12} L ${frontX + 22} ${hem}` });
  }
  if (kind === 'split-back') {
    paths.push({ kind: 'detail', d: `M ${margin + panelWidth * 0.58} ${top + 23} Q ${margin + panelWidth * 0.56} ${top + (waistY - top) * 0.52} ${margin + panelWidth * 0.54} ${hem}` });
  }
  if (kind === 'dartless-front') {
    const controlX = frontX + 4 + (waistInset - 4) * 0.5;
    const startY = bustY + 56;
    const controlY = startY + (waistY - startY) * 0.5;
    paths.push({ kind: 'detail', d: `M ${frontX + 4} ${startY} Q ${controlX} ${controlY} ${frontX + waistInset} ${waistY}` });
  }
  if (kind === 'seamless-back') {
    paths.push({ kind: 'detail', d: `M ${margin + 12} ${hem - 20} L ${margin + 12} ${hem}` });
  }
  if (kind === 'yoke-blouse') {
    const yokeLine = top + Math.min(shoulder * 1.65, 105);
    paths.push(
      { kind: 'detail', d: `M ${margin + 5} ${yokeLine} Q ${margin + panelWidth * 0.5} ${yokeLine + 2} ${margin + panelWidth - 5} ${yokeLine}` },
      { kind: 'detail', d: `M ${frontX + 5} ${yokeLine} Q ${frontX + panelWidth * 0.5} ${yokeLine + 2} ${frontX + panelWidth - 5} ${yokeLine}` },
    );
  }
  if (kind === 'night-dress') {
    paths.push(
      { kind: 'detail', d: `M ${margin + 5} ${waistY} Q ${margin + panelWidth * 0.5} ${waistY + 2} ${margin + panelWidth - 5} ${waistY} M ${frontX + 5} ${waistY} Q ${frontX + panelWidth * 0.5} ${waistY + 2} ${frontX + panelWidth - 5} ${waistY}` },
      { kind: 'detail', d: `M ${frontX + panelWidth * 0.3} ${waistY + 20} L ${frontX + panelWidth * 0.2} ${hem} M ${frontX + panelWidth * 0.7} ${waistY + 20} L ${frontX + panelWidth * 0.8} ${hem}` },
    );
  }
  if (kind === 'french-dress') {
    const empireLine = top + Math.min(frontLength * 0.78, 195);
    paths.push(
      { kind: 'detail', d: `M ${frontX + 8} ${empireLine} Q ${frontX + panelWidth * 0.5} ${empireLine + 2} ${frontX + panelWidth - 8} ${empireLine}` },
      { kind: 'detail', d: `M ${frontX + panelWidth * 0.5} ${empireLine + 15} L ${frontX + panelWidth * 0.5} ${hem}` },
    );
  }
  if (kind === 'tailored-jacket') {
    const lapel = Math.min(measures.lapelWidth * scale, panelWidth * 0.22);
    paths.push(
      { kind: 'detail', d: `M ${frontX + panelWidth * 0.18} ${top + 8} L ${frontX + panelWidth * 0.36} ${top + 95} L ${frontX + panelWidth * 0.18 + lapel} ${top + 140} L ${frontX + panelWidth * 0.18} ${top + 182}` },
      { kind: 'detail', d: `M ${frontX + panelWidth * 0.18 + lapel} ${top + 140} L ${frontX + panelWidth - 8} ${top + 175}` },
    );
  }
  if (kind === 'flare-jacket') {
    paths.push(
      { kind: 'detail', d: `M ${margin + 8} ${waistY} Q ${margin + panelWidth * 0.5} ${waistY + 2} ${margin + panelWidth - 8} ${waistY} M ${frontX + 8} ${waistY} Q ${frontX + panelWidth * 0.5} ${waistY + 2} ${frontX + panelWidth - 8} ${waistY}` },
      { kind: 'detail', d: `M ${margin + panelWidth * 0.3} ${waistY + 12} L ${margin + panelWidth * 0.2} ${hem} M ${frontX + panelWidth * 0.7} ${waistY + 12} L ${frontX + panelWidth * 0.8} ${hem}` },
    );
  }
  if (kind === 'classic-shirt' || kind === 'slim-fit-shirt') {
    paths.push(
      { kind: 'detail', d: `M ${frontX + panelWidth * 0.5} ${top + 8} L ${frontX + panelWidth * 0.5} ${hem - 8}` },
      { kind: 'detail', d: `M ${frontX + panelWidth * 0.5 - 10} ${top + 18} L ${frontX + panelWidth * 0.5 + 10} ${top + 18} M ${frontX + panelWidth * 0.5 - 10} ${top + 58} L ${frontX + panelWidth * 0.5 + 10} ${top + 58} M ${frontX + panelWidth * 0.5 - 10} ${top + 98} L ${frontX + panelWidth * 0.5 + 10} ${top + 98}` },
    );
  }
  if (kind !== 'princess-dress' && kind !== 'split-front') {
    paths.push(
      { kind: 'detail', d: `M ${margin} ${hipY} L ${margin + panelWidth} ${hipY} M ${frontX} ${hipY} L ${frontX + panelWidth} ${hipY}` },
    );
  }

  const backLabel = kind === 'seamless-back' ? 'ESPALDA · AL DOBLEZ' : 'ESPALDA';
  return {
    width,
    height,
    paths,
    labels: [
      { x: margin + pieceWidth / 2, y: hem + 24, text: backLabel },
      {
        x: frontX + pieceWidth / 2,
        y: hem + 24,
        text: dress
          ? 'DELANTERO · VESTIDO'
          : kind === 'tailored-jacket'
            ? 'DELANTERO · SOLAPA'
            : kind === 'classic-shirt' || kind === 'slim-fit-shirt'
              ? 'DELANTERO · CAMISA'
            : 'DELANTERO',
      },
    ],
  };
}

function createPlainSkirtShape(measures: Record<string, number>): PatternShape {
  const scale = 5;
  const waistWidth = measures.waist * scale * 0.25;
  const hipWidth = measures.hip * scale * 0.25;
  const length = measures.skirtLength * scale;
  const margin = 48;
  const gap = 60;
  const flare = Math.max(hipWidth * 1.35, waistWidth + 90);
  const width = Math.ceil(margin * 2 + flare * 2 + gap);
  const height = Math.ceil(length + margin * 2 + 48);
  const frontX = margin;
  const backX = margin + flare + gap;
  const hipY = margin + measures.waistToHip * scale;
  const hem = margin + length;
  const frontHem = Math.max(waistWidth, hipWidth) * 1.3;
  const backHem = Math.max(waistWidth * 1.15, hipWidth * 1.4);

  return {
    width,
    height,
    paths: [
      {
        kind: 'outline',
        d: `M ${frontX} ${margin} Q ${frontX + waistWidth * 0.5} ${margin + 12} ${frontX + waistWidth} ${margin} L ${frontX + frontHem} ${hem} L ${frontX + frontHem * 0.12} ${hem} Z`,
      },
      {
        kind: 'outline',
        d: `M ${backX} ${margin} Q ${backX + waistWidth * 0.58} ${margin + 16} ${backX + waistWidth * 1.15} ${margin} L ${backX + backHem} ${hem} L ${backX + backHem * 0.1} ${hem} Z`,
      },
      {
        kind: 'detail',
        d: `M ${frontX + waistWidth * 0.5} ${margin + 15} L ${frontX + frontHem * 0.55} ${hem - 12} M ${backX + waistWidth * 0.58} ${margin + 18} L ${backX + backHem * 0.55} ${hem - 12}`,
      },
      {
        kind: 'detail',
        d: `M ${frontX} ${hipY} L ${frontX + waistWidth * 1.06} ${hipY} M ${backX} ${hipY} L ${backX + waistWidth * 1.2} ${hipY}`,
      },
    ],
    labels: [
      { x: frontX + frontHem * 0.55, y: hem + 24, text: 'DELANTERO · AL DOBLEZ' },
      { x: backX + backHem * 0.55, y: hem + 24, text: 'ESPALDA' },
    ],
  };
}

function createGoredSkirtShape(measures: Record<string, number>): PatternShape {
  const scale = 5;
  const panelCount = Math.round(measures.goreCount);
  const length = measures.skirtLength * scale;
  const waistPerPanel = (measures.waist / panelCount) * scale;
  const hipPerPanel = (measures.hip / panelCount) * scale;
  const margin = 40;
  const panelGap = 18;
  const topWidth = Math.max(waistPerPanel, 46);
  const hemWidth = Math.max(hipPerPanel, topWidth * 1.55);
  const cellWidth = hemWidth + panelGap;
  const width = Math.ceil(margin * 2 + panelCount * cellWidth - panelGap);
  const height = Math.ceil(length + margin * 2 + 48);
  const hem = margin + length;
  const paths: PatternShape['paths'] = [];
  const labels: PatternShape['labels'] = [];

  for (let index = 0; index < panelCount; index += 1) {
    const x = margin + index * cellWidth;
    const leftInset = (hemWidth - topWidth) * 0.5;
    paths.push(
      {
        kind: 'outline',
        d: `M ${x + leftInset} ${margin} Q ${x + hemWidth / 2} ${margin + 9} ${x + leftInset + topWidth} ${margin} L ${x + hemWidth} ${hem} Q ${x + hemWidth / 2} ${hem - 8} ${x} ${hem} Z`,
      },
      {
        kind: 'detail',
        d: `M ${x + hemWidth / 2} ${margin + 22} L ${x + hemWidth / 2} ${hem - 18} M ${x + leftInset} ${margin + measures.waistToHip * scale} L ${x + hemWidth - leftInset} ${margin + measures.waistToHip * scale}`,
      },
    );
    labels.push({
      x: x + hemWidth / 2,
      y: hem + 24,
      text: `NESGA ${index + 1}`,
    });
  }

  return { width, height, paths, labels };
}

function createSleeveShape(measures: Record<string, number>): PatternShape {
  const scale = 5;
  const upperHalf = measures.upperArm * scale * 0.5;
  const elbowHalf = measures.elbow * scale * 0.5;
  const wristHalf = measures.wrist * scale * 0.5;
  const length = measures.sleeveLength * scale;
  const margin = 62;
  const elbowY = margin + Math.min(measures.shoulderToElbow * scale, length * 0.68);
  const capHeight = Math.min(
    measures.armhole * scale * 0.55,
    upperHalf * 1.25,
    Math.max(20, elbowY - margin - 24),
  );
  const hem = margin + length;
  const center = margin + upperHalf + 30;
  const width = Math.ceil(center + upperHalf + margin);
  const height = Math.ceil(hem + margin + 30);
  const capY = margin + capHeight;
  const capToElbow = elbowY - capY;
  const rightElbowControl1 = upperHalf * 0.7 + elbowHalf * 0.3;
  const rightElbowControl2 = upperHalf * 0.3 + elbowHalf * 0.7;

  return {
    width,
    height,
    paths: [
      {
        kind: 'outline',
        d: `M ${center} ${margin} C ${center + upperHalf * 0.38} ${margin + 2} ${center + upperHalf} ${margin + capHeight * 0.35} ${center + upperHalf} ${capY} C ${center + rightElbowControl1} ${capY + capToElbow * 0.3} ${center + rightElbowControl2} ${capY + capToElbow * 0.72} ${center + elbowHalf} ${elbowY} L ${center + wristHalf} ${hem} L ${center - wristHalf} ${hem} L ${center - elbowHalf} ${elbowY} C ${center - rightElbowControl2} ${capY + capToElbow * 0.72} ${center - rightElbowControl1} ${capY + capToElbow * 0.3} ${center - upperHalf} ${capY} C ${center - upperHalf} ${margin + capHeight * 0.35} ${center - upperHalf * 0.38} ${margin + 2} ${center} ${margin} Z`,
      },
      {
        kind: 'detail',
        d: `M ${center - elbowHalf} ${elbowY} L ${center + elbowHalf} ${elbowY} M ${center} ${margin + 12} L ${center} ${hem - 12}`,
      },
    ],
    labels: [
      { x: center, y: hem + 24, text: 'FORRO DE MANGA · CORTAR 2' },
    ],
  };
}

type SkirtVariantKind =
  | 'mermaid-skirt'
  | 'wrap-skirt'
  | 'half-circle-skirt'
  | 'flared-skirt'
  | 'pleated-skirt'
  | 'one-dart-skirt'
  | 'two-dart-skirt';

function createSkirtVariantShape(
  kind: SkirtVariantKind,
  measures: Record<string, number>,
): PatternShape {
  const scale = 5;
  const margin = 44;
  const gap = 38;
  const length = measures.skirtLength * scale;
  const waistWidth = Math.max((measures.waist / 4) * scale, 85);
  const hipWidth = Math.max((measures.hip / 4) * scale, waistWidth);
  const flareWidth =
    kind === 'flared-skirt'
      ? Math.max((measures.hemWidth * scale) / 4, hipWidth * 1.4)
      : kind === 'one-dart-skirt' || kind === 'two-dart-skirt'
        ? hipWidth * 1.12
        : hipWidth * 1.45;
  const pleatExtra =
    kind === 'pleated-skirt' ? measures.pleatDepth * scale * 2.4 : 0;
  const wrapExtra = kind === 'wrap-skirt' ? measures.overlap * scale * 0.6 : 0;
  const panelWidth = Math.max(hipWidth, flareWidth, hipWidth + pleatExtra, hipWidth + wrapExtra);
  const secondX = margin + panelWidth + gap;
  const width = Math.ceil(margin * 2 + panelWidth * 2 + gap);
  const height = Math.ceil(margin * 2 + length + 48);
  const hem = margin + length;
  const hipY = margin + Math.min(measures.waistToHip * scale, length * 0.38);
  const kneeY = Math.min(
    hem - 20,
    Math.max(hipY + 20, margin + Math.min(measures.flareStart * scale, length * 0.78)),
  );
  const frontCenter = margin + panelWidth * 0.5;
  const backCenter = secondX + panelWidth * 0.5;
  const paths: PatternShape['paths'] = [];

  if (kind === 'half-circle-skirt') {
    const sideCurveY = margin + Math.min(length * 0.28, 110);
    for (const center of [frontCenter, backCenter]) {
      paths.push({
        kind: 'outline',
        d: `M ${center - waistWidth * 0.28} ${margin} Q ${center} ${margin - 6} ${center + waistWidth * 0.28} ${margin} Q ${center + panelWidth * 0.46} ${sideCurveY} ${center + flareWidth * 0.5} ${hem} Q ${center} ${hem + 8} ${center - flareWidth * 0.5} ${hem} Q ${center - panelWidth * 0.46} ${sideCurveY} ${center - waistWidth * 0.28} ${margin} Z`,
      });
    }
    paths.push(
      { kind: 'detail', d: `M ${frontCenter} ${margin + 24} L ${frontCenter} ${hem - 18} M ${backCenter} ${margin + 24} L ${backCenter} ${hem - 18}` },
      { kind: 'detail', d: `M ${margin + 8} ${hipY} L ${margin + panelWidth - 8} ${hipY} M ${secondX + 8} ${hipY} L ${secondX + panelWidth - 8} ${hipY}` },
    );
  } else {
    const frontHemWidth = kind === 'wrap-skirt' ? panelWidth : flareWidth;
    const backHemWidth = kind === 'pleated-skirt' ? hipWidth * 1.3 : flareWidth;
    const frontLeft = margin + (panelWidth - frontHemWidth) / 2;
    const backLeft = secondX + (panelWidth - backHemWidth) / 2;
    const frontWaistX = margin + (panelWidth - waistWidth) / 2;
    const backWaistX = secondX + (panelWidth - waistWidth) / 2;

    if (kind === 'mermaid-skirt') {
      const fittedHalf = hipWidth * 0.36;
      const flareHeight = hem - kneeY;
      const frontRight = frontLeft + frontHemWidth;
      const backRight = backLeft + backHemWidth;
      const frontKneeRight = frontCenter + fittedHalf;
      const backKneeRight = backCenter + fittedHalf;
      const frontKneeLeft = frontCenter - fittedHalf;
      const backKneeLeft = backCenter - fittedHalf;
      const flareControlY = kneeY + flareHeight * 0.35;
      const waistToHip = hipY - margin;
      const outline = (
        center: number,
        waistLeft: number,
        waistRight: number,
        hipLeft: number,
        hipRight: number,
        kneeLeft: number,
        kneeRight: number,
        hemLeft: number,
        hemRight: number,
      ) => `M ${waistLeft} ${margin} Q ${center} ${margin + 10} ${waistRight} ${margin} C ${waistRight + (hipRight - waistRight) * 0.35} ${margin + waistToHip * 0.35} ${hipRight} ${margin + waistToHip * 0.7} ${hipRight} ${hipY} C ${hipRight - (hipRight - kneeRight) * 0.3} ${hipY + (kneeY - hipY) * 0.3} ${kneeRight} ${hipY + (kneeY - hipY) * 0.72} ${kneeRight} ${kneeY} Q ${kneeRight} ${flareControlY} ${hemRight} ${hem} Q ${center} ${hem + Math.min(8, flareHeight * 0.06)} ${hemLeft} ${hem} Q ${kneeLeft} ${hem - flareHeight * 0.35} ${kneeLeft} ${kneeY} C ${kneeLeft} ${kneeY - (kneeY - hipY) * 0.3} ${hipLeft + (kneeLeft - hipLeft) * 0.1} ${kneeY - (kneeY - hipY) * 0.72} ${hipLeft} ${hipY} C ${hipLeft + (waistLeft - hipLeft) * 0.25} ${hipY - waistToHip * 0.3} ${waistLeft - (waistLeft - hipLeft) * 0.1} ${margin + waistToHip * 0.1} ${waistLeft} ${margin} Z`;
      paths.push(
        {
          kind: 'outline',
          d: outline(
            frontCenter,
            frontWaistX,
            frontWaistX + waistWidth,
            margin,
            margin + panelWidth,
            frontKneeLeft,
            frontKneeRight,
            frontLeft,
            frontRight,
          ),
        },
        {
          kind: 'outline',
          d: outline(
            backCenter,
            backWaistX,
            backWaistX + waistWidth,
            secondX,
            secondX + panelWidth,
            backKneeLeft,
            backKneeRight,
            backLeft,
            backRight,
          ),
        },
      );
      paths.push({
        kind: 'detail',
        d: `M ${frontKneeLeft} ${kneeY} L ${frontKneeRight} ${kneeY} M ${backKneeLeft} ${kneeY} L ${backKneeRight} ${kneeY}`,
      });
    } else {
      const frontRight = frontLeft + frontHemWidth;
      const backRight = backLeft + backHemWidth;
      paths.push(
        {
          kind: 'outline',
          d: `M ${frontWaistX} ${margin} Q ${frontCenter} ${margin + 10} ${frontWaistX + waistWidth} ${margin} L ${margin + hipWidth} ${hipY} L ${frontRight} ${hem} L ${frontLeft} ${hem} L ${margin} ${hipY} Z`,
        },
        {
          kind: 'outline',
          d: `M ${backWaistX} ${margin} Q ${backCenter} ${margin + 10} ${backWaistX + waistWidth} ${margin} L ${secondX + hipWidth} ${hipY} L ${backRight} ${hem} L ${backLeft} ${hem} L ${secondX} ${hipY} Z`,
        },
      );
      if (kind === 'wrap-skirt') {
        paths.push({
          kind: 'detail',
          d: `M ${frontWaistX + waistWidth} ${margin + 8} L ${frontLeft + frontHemWidth - 12} ${hem - 10} M ${frontWaistX + waistWidth * 0.5} ${margin + 12} L ${frontWaistX + waistWidth * 0.5} ${hipY}`,
        });
      } else if (kind === 'pleated-skirt') {
        const pleatStep = panelWidth / 4;
        paths.push({
          kind: 'detail',
          d: `M ${margin + pleatStep} ${margin} L ${margin + pleatStep} ${hem} M ${margin + pleatStep * 1.5} ${margin} L ${margin + pleatStep * 1.5} ${hem} M ${margin + pleatStep * 2} ${margin} L ${margin + pleatStep * 2} ${hem} M ${secondX} ${hipY} L ${secondX + panelWidth} ${hipY}`,
        });
      } else if (kind === 'one-dart-skirt' || kind === 'two-dart-skirt') {
        const dartCount = kind === 'one-dart-skirt' ? 1 : 2;
        const dartDepth = Math.min(length * 0.18, measures.waistToHip * scale * 0.6);
        const drawDarts = (center: number) =>
          Array.from({ length: dartCount }, (_, index) => {
            const offset = (index - (dartCount - 1) / 2) * panelWidth * 0.2;
            const dartCenter = center + offset;
            return `M ${dartCenter - 8} ${margin + 8} L ${dartCenter} ${margin + dartDepth} L ${dartCenter + 8} ${margin + 8}`;
          }).join(' ');
        paths.push(
          {
            kind: 'detail',
            d: `${drawDarts(frontCenter)} ${drawDarts(backCenter)} M ${margin} ${hipY} L ${margin + hipWidth} ${hipY} M ${secondX} ${hipY} L ${secondX + hipWidth} ${hipY}`,
          },
        );
      } else {
        paths.push({
          kind: 'detail',
          d: `M ${frontCenter} ${margin + 16} L ${frontCenter} ${hem - 15} M ${backCenter} ${margin + 16} L ${backCenter} ${hem - 15} M ${margin} ${hipY} L ${margin + hipWidth} ${hipY} M ${secondX} ${hipY} L ${secondX + hipWidth} ${hipY}`,
        });
      }
    }
  }

  return {
    width,
    height,
    paths,
    labels: [
      { x: frontCenter, y: hem + 24, text: kind === 'wrap-skirt' ? 'DELANTERO · CRUCE' : 'DELANTERO' },
      { x: backCenter, y: hem + 24, text: 'ESPALDA' },
    ],
  };
}

function createTrouserShape(
  kind: 'classic-trousers' | 'jeans',
  measures: Record<string, number>,
): PatternShape {
  const scale = 4;
  const margin = 48;
  const gap = 48;
  const length = measures.pantLength * scale;
  const panelWidth = Math.max((measures.hip * scale) * 0.3, 150);
  const waistWidth = Math.max((measures.waist * scale) * 0.26, 90);
  const kneeWidth = Math.max((measures.knee * scale) * 0.28, 80);
  const hemWidth = Math.max((measures.hem * scale) * 0.26, 70);
  const frontX = margin;
  const backX = frontX + panelWidth + gap;
  const top = margin;
  const hemY = top + length;
  const hipY = Math.min(hemY - 100, top + measures.hipDepth * scale);
  const crotchY = Math.max(
    hipY + 24,
    Math.min(hemY - 60, top + measures.crotchHeight * scale),
  );
  const kneeY = Math.min(hemY - 28, Math.max(crotchY + 24, top + length * 0.62));
  const width = Math.ceil(margin * 2 + panelWidth * 2 + gap);
  const height = Math.ceil(hemY + margin + 44);
  const frontCrotch = panelWidth * 0.32;
  const backCrotch = panelWidth * 0.48;
  const pieceOutline = (
    x: number,
    crotchOffset: number,
    outerKneeFraction: number,
    hemCenterFraction: number,
  ) => {
    const waistLeft = x + (panelWidth - waistWidth) / 2;
    const waistRight = x + (panelWidth + waistWidth) / 2;
    const hipRight = x + panelWidth;
    const outerKnee = x + panelWidth * outerKneeFraction;
    const outerHem = x + panelWidth * hemCenterFraction + hemWidth / 2;
    const innerHem = x + panelWidth * hemCenterFraction - hemWidth / 2;
    const innerKnee = x + panelWidth * 0.4 - kneeWidth / 2;
    const crotchX = x + crotchOffset;
    const hipDepth = hipY - top;
    const hipToKnee = kneeY - hipY;
    const kneeToHem = hemY - kneeY;
    const outerHipToKnee = hipRight - outerKnee;
    const innerKneeToCrotch = crotchX - innerKnee;

    return `M ${waistLeft} ${top} Q ${x + panelWidth / 2} ${top + 8} ${waistRight} ${top} C ${waistRight + (hipRight - waistRight) * 0.3} ${top + hipDepth * 0.3} ${hipRight} ${top + hipDepth * 0.7} ${hipRight} ${hipY} C ${hipRight - outerHipToKnee * 0.3} ${hipY + hipToKnee * 0.3} ${outerKnee + outerHipToKnee * 0.1} ${hipY + hipToKnee * 0.7} ${outerKnee} ${kneeY} C ${outerKnee + (outerHem - outerKnee) * 0.35} ${kneeY + kneeToHem * 0.35} ${outerHem} ${hemY - kneeToHem * 0.15} ${outerHem} ${hemY} L ${innerHem} ${hemY} C ${innerHem + (innerKnee - innerHem) * 0.35} ${hemY - kneeToHem * 0.35} ${innerKnee} ${kneeY + kneeToHem * 0.15} ${innerKnee} ${kneeY} C ${innerKnee + innerKneeToCrotch * 0.35} ${kneeY - (kneeY - crotchY) * 0.35} ${crotchX} ${crotchY + (kneeY - crotchY) * 0.1} ${crotchX} ${crotchY} C ${crotchX} ${crotchY - (crotchY - hipY) * 0.1} ${waistLeft} ${hipY + (crotchY - hipY) * 0.1} ${waistLeft} ${hipY} Z`;
  };

  return {
    width,
    height,
    paths: [
      {
        kind: 'outline',
        d: pieceOutline(frontX, frontCrotch, 0.72, 0.68),
      },
      {
        kind: 'outline',
        d: pieceOutline(backX, backCrotch, 0.75, 0.72),
      },
      {
        kind: 'detail',
        d: `M ${frontX + 5} ${hipY} L ${frontX + panelWidth - 5} ${hipY} M ${backX + 5} ${hipY} L ${backX + panelWidth - 5} ${hipY} M ${frontX + panelWidth * 0.2} ${kneeY} L ${frontX + panelWidth * 0.82} ${kneeY} M ${backX + panelWidth * 0.2} ${kneeY} L ${backX + panelWidth * 0.82} ${kneeY}`,
      },
      {
        kind: 'detail',
        d: kind === 'jeans'
          ? `M ${frontX + panelWidth * 0.2} ${top + 40} L ${frontX + panelWidth * 0.58} ${top + 45} L ${frontX + panelWidth * 0.52} ${top + measures.yokeDepth * scale} M ${frontX + panelWidth * 0.35} ${top + 15} Q ${frontX + panelWidth * 0.04} ${top + 55} ${frontX + panelWidth * 0.35} ${top + 110} L ${frontX + panelWidth * 0.58} ${top + 110} M ${backX + 8} ${top + measures.yokeDepth * scale} Q ${backX + panelWidth * 0.5} ${top + measures.yokeDepth * scale + 35} ${backX + panelWidth - 8} ${top + measures.yokeDepth * scale}`
          : `M ${frontX + panelWidth * 0.2} ${top + 15} L ${frontX + panelWidth * 0.27} ${hipY} M ${backX + panelWidth * 0.16} ${top + 15} L ${backX + panelWidth * 0.16} ${hipY}`,
      },
    ],
    labels: [
      { x: frontX + panelWidth * 0.55, y: hemY + 24, text: kind === 'jeans' ? 'DELANTERO · JEAN' : 'DELANTERO' },
      { x: backX + panelWidth * 0.55, y: hemY + 24, text: 'ESPALDA' },
    ],
  };
}

function createSleeveVariantShape(
  kind: 'tailored-sleeve' | 'kimono-sleeve' | 'raglan-sleeve' | 'tulip-sleeve',
  measures: Record<string, number>,
): PatternShape {
  const base = createSleeveShape(measures);
  if (kind === 'tailored-sleeve' || kind === 'raglan-sleeve') {
    const center = 62 + measures.upperArm * 2.5 + 30;
    const elbowY = 62 + Math.min(measures.shoulderToElbow * 5, measures.sleeveLength * 5 * 0.68);
    const extraDetails = kind === 'tailored-sleeve'
      ? `M ${center} 74 L ${center} ${elbowY} M ${center - 24} ${elbowY - 18} L ${center + 24} ${elbowY - 18}`
      : `M ${center - measures.upperArm * 2.5} 95 L ${center - 16} 185 M ${center + measures.upperArm * 2.5} 95 L ${center + 16} 185`;
    return {
      ...base,
      paths: [...base.paths, { kind: 'detail', d: extraDetails }],
      labels: [{ ...base.labels[0], text: kind === 'tailored-sleeve' ? 'MANGA SASTRE · DOS PIEZAS' : 'MANGA RANGLÁN' }],
    };
  }

  const scale = 5;
  const margin = 54;
  const halfArm = measures.upperArm * scale * 0.5;
  const length = measures.sleeveLength * scale;
  const hemY = margin + length;

  if (kind === 'kimono-sleeve') {
    const extension = measures.shoulderExtension * scale;
    const bodyWidth = halfArm * 1.35;
    const width = Math.ceil(margin * 2 + bodyWidth + extension * 2);
    const center = margin + extension + bodyWidth * 0.5;
    const bodyHalf = bodyWidth * 0.5;
    const neckHalf = Math.min(bodyWidth * 0.22, 38);
    const neckDepth = Math.min(neckHalf * 0.6, 24);
    const outerLeft = margin;
    const outerRight = width - margin;
    const underarmY = margin + Math.min(length * 0.58, measures.shoulderToElbow * scale);
    return {
      width,
      height: Math.ceil(hemY + margin + 40),
      paths: [
        {
          kind: 'outline',
          d: `M ${center - neckHalf} ${margin} Q ${center} ${margin + neckDepth} ${center + neckHalf} ${margin} L ${center + bodyHalf} ${margin + 22} L ${outerRight} ${margin + 55} L ${outerRight} ${hemY} L ${center + bodyHalf} ${underarmY} L ${center + bodyHalf} ${hemY} L ${center - bodyHalf} ${hemY} L ${center - bodyHalf} ${underarmY} L ${outerLeft} ${hemY} L ${outerLeft} ${margin + 55} L ${center - bodyHalf} ${margin + 22} Z`,
        },
        { kind: 'detail', d: `M ${center} ${margin + neckDepth + 12} L ${center} ${hemY - 20}` },
      ],
      labels: [{ x: width / 2, y: hemY + 24, text: 'MANGA KIMONO · CUERPO INTEGRADO' }],
    };
  }

  const panelWidth = Math.max(halfArm * 1.6, 100);
  const panelGap = 28;
  const tulipLength = Math.min(length * 0.55, measures.armhole * scale * 0.9);
  const tulipHemY = margin + tulipLength;
  const secondX = margin + panelWidth + panelGap;
  const width = Math.ceil(margin * 2 + panelWidth * 2 + panelGap);
  const height = Math.ceil(tulipHemY + margin + 40);
  const petalPath = (x: number, mirror: boolean) => {
    const px = (fraction: number) => x + (mirror ? 1 - fraction : fraction) * panelWidth;
    const capY = margin + 14;
    const overlapY = margin + tulipLength * 0.68;
    return `M ${px(0.08)} ${capY} C ${px(0.28)} ${margin + 2} ${px(0.68)} ${margin + 2} ${px(0.9)} ${capY} C ${px(0.9)} ${margin + tulipLength * 0.22} ${px(0.8)} ${margin + tulipLength * 0.5} ${px(0.74)} ${overlapY} Q ${px(0.55)} ${margin + tulipLength * 0.88} ${px(0.27)} ${tulipHemY} C ${px(0.22)} ${margin + tulipLength * 1.04} ${px(0.14)} ${margin + tulipLength * 0.86} ${px(0.1)} ${margin + tulipLength * 0.82} C ${px(0.095)} ${margin + tulipLength * 0.55} ${px(0.085)} ${margin + tulipLength * 0.25} ${px(0.08)} ${capY} Z`;
  };
  return {
    width,
    height,
    paths: [
      { kind: 'outline', d: petalPath(margin, false) },
      { kind: 'outline', d: petalPath(secondX, true) },
      { kind: 'detail', d: `M ${margin + panelWidth / 2} ${margin + 30} L ${margin + panelWidth / 2} ${tulipHemY - 20} M ${secondX + panelWidth / 2} ${margin + 30} L ${secondX + panelWidth / 2} ${tulipHemY - 20}` },
    ],
    labels: [
      { x: margin + panelWidth / 2, y: tulipHemY + 24, text: 'PIEZA A' },
      { x: secondX + panelWidth / 2, y: tulipHemY + 24, text: 'PIEZA B' },
    ],
  };
}

function createCollarShape(
  kind: 'cowl-collar' | 'neru-collar' | 'peter-pan-collar',
  measures: Record<string, number>,
): PatternShape {
  const scale = 5;
  const margin = 42;
  const neckWidth = Math.max(measures.neckline * scale * 0.55, 100);
  const collarWidth = measures.collarWidth * scale;
  const collarDepth = measures.collarDepth * scale;
  const cellWidth = neckWidth + collarWidth * 1.8;
  const gap = 28;
  const width = Math.ceil(margin * 2 + cellWidth * (kind === 'peter-pan-collar' ? 2 : 1) + gap);
  const height = Math.ceil(margin * 2 + collarWidth + collarDepth + 54);
  const paths: PatternShape['paths'] = [];
  const labels: PatternShape['labels'] = [];

  if (kind === 'neru-collar') {
    const collarHeight = Math.max(collarWidth, collarDepth * 0.65);
    paths.push(
      { kind: 'outline', d: `M ${margin} ${margin + collarHeight * 0.25} Q ${margin + neckWidth * 0.5} ${margin} ${margin + neckWidth} ${margin + collarHeight * 0.25} L ${margin + neckWidth} ${margin + collarHeight} Q ${margin + neckWidth * 0.5} ${margin + collarHeight * 0.75} ${margin} ${margin + collarHeight} Z` },
      { kind: 'detail', d: `M ${margin} ${margin + collarHeight * 0.6} Q ${margin + neckWidth * 0.5} ${margin + collarHeight * 0.4} ${margin + neckWidth} ${margin + collarHeight * 0.6} M ${margin + neckWidth * 0.5} ${margin + collarHeight * 0.2} L ${margin + neckWidth * 0.5} ${margin + collarHeight * 0.8}` },
    );
    labels.push({ x: margin + neckWidth / 2, y: margin + collarHeight + 24, text: 'CUELLO NERÚ · AL DOBLEZ' });
  } else if (kind === 'cowl-collar') {
    paths.push(
      { kind: 'outline', d: `M ${margin + 10} ${margin} Q ${margin + neckWidth * 0.5} ${margin + collarDepth * 0.55} ${margin + neckWidth} ${margin} Q ${margin + neckWidth + collarWidth} ${margin + collarDepth * 0.45} ${margin + neckWidth + collarWidth * 0.7} ${margin + collarWidth + collarDepth} Q ${margin + neckWidth * 0.5} ${margin + collarWidth + collarDepth * 0.75} ${margin + collarWidth * 0.3} ${margin + collarWidth + collarDepth} Q ${margin - collarWidth * 0.25} ${margin + collarDepth * 0.45} ${margin + 10} ${margin} Z` },
      { kind: 'detail', d: `M ${margin + 10} ${margin + 18} Q ${margin + neckWidth * 0.5} ${margin + collarDepth * 0.5} ${margin + neckWidth} ${margin + 18}` },
    );
    labels.push({ x: margin + neckWidth / 2, y: margin + collarWidth + collarDepth + 24, text: 'CUELLO CASCADA' });
  } else {
    for (let index = 0; index < 2; index += 1) {
      const x = margin + index * (cellWidth + gap);
      paths.push({
        kind: 'outline',
        d: `M ${x} ${margin + collarWidth} Q ${x + neckWidth * 0.3} ${margin} ${x + neckWidth} ${margin + collarWidth * 0.35} Q ${x + neckWidth + collarWidth} ${margin + collarWidth * 1.1} ${x + neckWidth * 0.72} ${margin + collarWidth + collarDepth} Q ${x + neckWidth * 0.35} ${margin + collarWidth + collarDepth * 0.8} ${x} ${margin + collarWidth} Z`,
      });
      labels.push({ x: x + neckWidth * 0.55, y: margin + collarWidth + collarDepth + 24, text: `CUELLO BEBÉ · ${index + 1}` });
    }
    paths.push({ kind: 'detail', d: `M ${margin + 8} ${margin + collarWidth + 4} Q ${margin + neckWidth * 0.4} ${margin + collarWidth * 0.55} ${margin + neckWidth * 0.75} ${margin + collarWidth + collarDepth - 5} M ${margin + cellWidth + gap + 8} ${margin + collarWidth + 4} Q ${margin + cellWidth + gap + neckWidth * 0.4} ${margin + collarWidth * 0.55} ${margin + cellWidth + gap + neckWidth * 0.75} ${margin + collarWidth + collarDepth - 5}` });
  }

  return { width, height, paths, labels };
}

function createHoodShape(measures: Record<string, number>): PatternShape {
  const scale = 5;
  const margin = 44;
  const depth = measures.hoodDepth * scale;
  const head = measures.headCircumference * scale * 0.45;
  const neck = measures.neckline * scale * 0.45;
  const pieceWidth = Math.max(head + neck * 0.45, 170);
  const width = Math.ceil(margin * 2 + pieceWidth * 2 + 28);
  const height = Math.ceil(margin * 2 + depth + 58);
  const secondX = margin + pieceWidth + 28;
  const piecePath = (x: number) =>
    `M ${x} ${margin + depth * 0.35} Q ${x + pieceWidth * 0.08} ${margin} ${x + pieceWidth * 0.55} ${margin} Q ${x + pieceWidth} ${margin + depth * 0.12} ${x + pieceWidth} ${margin + depth * 0.45} L ${x + pieceWidth * 0.82} ${margin + depth} Q ${x + pieceWidth * 0.45} ${margin + depth * 0.82} ${x} ${margin + depth * 0.9} Z`;

  return {
    width,
    height,
    paths: [
      { kind: 'outline', d: piecePath(margin) },
      { kind: 'outline', d: piecePath(secondX) },
      { kind: 'detail', d: `M ${margin + pieceWidth * 0.58} ${margin + 8} Q ${margin + pieceWidth * 0.92} ${margin + depth * 0.26} ${margin + pieceWidth * 0.66} ${margin + depth * 0.68} M ${secondX + pieceWidth * 0.58} ${margin + 8} Q ${secondX + pieceWidth * 0.92} ${margin + depth * 0.26} ${secondX + pieceWidth * 0.66} ${margin + depth * 0.68}` },
    ],
    labels: [
      { x: margin + pieceWidth / 2, y: margin + depth + 24, text: 'CAPOTA · LATERAL 1' },
      { x: secondX + pieceWidth / 2, y: margin + depth + 24, text: 'CAPOTA · LATERAL 2' },
    ],
  };
}
