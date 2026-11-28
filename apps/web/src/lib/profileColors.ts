export interface ScoreLevel {
  id: 'high' | 'mid' | 'low';
  label: string;
  range: string;
  description: string;
  color: string;
  softBg: string;
}

/**
 * Niveles de color suaves según puntaje (9 a 36), con contraste >= 4.5:1 sobre blanco y con texto blanco.
 */
export const SCORE_LEVELS: readonly ScoreLevel[] = [
  {
    id: 'high',
    label: 'Alto (Fortaleza)',
    range: '27 – 36',
    description: 'Perfil muy desarrollado',
    color: '#2f7d57',
    softBg: '#eef7f2',
  },
  {
    id: 'mid',
    label: 'Medio (En desarrollo)',
    range: '18 – 26',
    description: 'Nivel intermedio, con margen para potenciar',
    color: '#8c6700',
    softBg: '#fefbe8',
  },
  {
    id: 'low',
    label: 'Inicial (Por potenciar)',
    range: '9 – 17',
    description: 'Área prioritaria de desarrollo',
    color: '#b54545',
    softBg: '#fdf3f3',
  },
];

export function scoreLevel(score: number): ScoreLevel {
  if (score >= 27) return SCORE_LEVELS[0]!;
  if (score >= 18) return SCORE_LEVELS[1]!;
  return SCORE_LEVELS[2]!;
}
