// form-scoring.types.ts

// TIPOS DE PONTUAÇÃO

// Tipos de pontuação automática vs manual
export type QuestionScoringType =
  | "auto" // Rating, Linear Scale, Multiple Choice, etc
  | "manual" // Short/Long Text, Upload
  | "none"; // Email, Date, Time, Signature

// Tipos de modo de pontuação
export type ScoringMode = "none" | "enabled";

// CONFIGURAÇÕES DE PESO

export interface WeightItem {
  id: string;
  enabled: boolean;
  percentage: number; // 0-100
}

/**
 * Configuração de peso de uma questão
 */
export interface QuestionWeight {
  enabled: boolean;
  percentage: number; // 0-100 (% dentro da seção)
  maxPoints: number; // calculado automaticamente
  scoringType: QuestionScoringType;
}

/**
 * Configuração de peso de uma opção de escolha
 */
export interface QuestionChoiceOptionWeight {
  enabled: boolean;
  points: number; // Pontos que esta opção vale
  isCorrect?: boolean; // Marcar como "resposta correta" (opcional)
}

/**
 * Configuração de pesos para questões Grid
 * Mapeia combinações row-col para pontos
 */
export interface GridWeightConfig {
  enabled: boolean;
  weights: Record<string, number>; // "rowId-colId" -> points
}

/**
 * Configuração de peso de uma seção
 */
export interface SectionWeight {
  enabled: boolean;
  percentage: number; // 0-100 (% do formulário)
  maxPoints: number; // calculado automaticamente
}

// RUBRICAS

/**
 * Nível de rubrica (para questões manuais)
 */
export interface RubricLevel {
  id: string;
  label: string; // Ex: "Excelente", "Bom", "Regular"
  description: string; // Descrição detalhada
  minPoints: number; // Faixa mínima
  maxPoints: number; // Faixa máxima
  order: number;
}

/**
 * Configuração de rubrica de uma questão
 */
export interface QuestionRubric {
  enabled: boolean;
  levels: RubricLevel[];
  requireJustification: boolean; // Se exige comentário ao avaliar
}

// CONFIGURAÇÃO GLOBAL DE SCORING (ESTRUTURA TÉCNICA)

/**
 * Configuração global de scoring do formulário
 * Controlada pelo Floating Panel de Scoring
 *
 * IMPORTANTE: Este é o nível técnico/estrutural.
 * As configurações de comportamento ficam em FormSettings.evaluation
 */
export interface FormScoringConfig {
  enabled?: boolean;
  maxScore?: number;
  scale: { min: number; max: number }; // Ex: { min: 0, max: 10 }

  // Distribuição automática ou manual de pesos
  autoDistribute: boolean; // Se true, distribui igualmente; se false, manual

  // Se mostra preview de pontos durante configuração
  showPointsPreview: boolean;
}

// VALORES PADRÃO

export const DEFAULT_FORM_SCORING_CONFIG: FormScoringConfig = {
  scale: { min: 0, max: 10 },
  autoDistribute: true,
  showPointsPreview: true,
};

export const DEFAULT_SECTION_WEIGHT: SectionWeight = {
  enabled: false,
  percentage: 0,
  maxPoints: 0,
};

export const DEFAULT_QUESTION_WEIGHT: QuestionWeight = {
  enabled: false,
  percentage: 0,
  maxPoints: 0,
  scoringType: "none",
};

export const DEFAULT_QUESTION_RUBRIC: QuestionRubric = {
  enabled: false,
  levels: [],
  requireJustification: false,
};

/**
 * Gera template de rubrica acadêmica padrão (4 níveis).
 *
 * @param maxPoints - Pontuação máxima da questão
 * @param baseId - ID base para gerar ids estáveis (ex: questionId).
 *                 Se não fornecido, usa timestamp — adequado apenas para
 *                 criação interativa onde o id não precisa ser persistido.
 */
export function generateDefaultRubricLevels(
  maxPoints: number,
  baseId?: string
): RubricLevel[] {
  const prefix = baseId ?? `rubric-${Date.now()}`;

  return [
    {
      id: `${prefix}-level-0`,
      label: "Excelente",
      description: "Supera as expectativas",
      minPoints: Math.round(maxPoints * 0.85 * 100) / 100,
      maxPoints: maxPoints,
      order: 0,
    },
    {
      id: `${prefix}-level-1`,
      label: "Bom",
      description: "Atende as expectativas",
      minPoints: Math.round(maxPoints * 0.7 * 100) / 100,
      maxPoints: Math.round(maxPoints * 0.84 * 100) / 100,
      order: 1,
    },
    {
      id: `${prefix}-level-2`,
      label: "Regular",
      description: "Atende parcialmente",
      minPoints: Math.round(maxPoints * 0.5 * 100) / 100,
      maxPoints: Math.round(maxPoints * 0.69 * 100) / 100,
      order: 2,
    },
    {
      id: `${prefix}-level-3`,
      label: "Insuficiente",
      description: "Não atende as expectativas",
      minPoints: 0,
      maxPoints: Math.round(maxPoints * 0.49 * 100) / 100,
      order: 3,
    },
  ];
}