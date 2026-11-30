import { QuestionScoringType } from "./form-scoring.types";

// Resposta de rubrica selecionada pelo avaliador
export interface RubricResponseData {
  selectedLevelId: string;
  levelLabel: string;
  points: number;
  justification?: string;
}

// Resultado de pontuação de uma questão específica
export interface QuestionScoreResult {
  questionId: string;
  sectionId: string;
  scoringType: QuestionScoringType;

  // Pontuação
  earnedPoints: number;
  maxPoints: number;
  percentage: number; // % de acerto na questão (0-100)

  // Rubrica (se manual)
  rubricResponse?: RubricResponseData;

  // Metadados
  isAnswered: boolean;
  requiresManualReview: boolean; // true para questões manuais sem rubrica selecionada
}

// Resultado de pontuação de uma seção
export interface SectionScoreResult {
  sectionId: string;
  sectionTitle?: string;
  earnedPoints: number;
  maxPoints: number;
  percentage: number;
  questionsScore: QuestionScoreResult[];
}

// Resultado completo de pontuação do formulário
export interface FormScoreResult {
  formId: string;

  // Pontuação total
  totalEarnedPoints: number;
  totalMaxPoints: number;
  finalScore: number; // Normalizado para escala (ex: 7.5 de 10)
  finalPercentage: number;

  // Breakdown por seção
  sectionsScore: SectionScoreResult[];

  // Metadados
  answeredQuestions: number;
  totalQuestions: number; // Apenas questões com peso
  questionsNeedingReview: number; // Manuais sem rubrica

  // Comparação com média
  averageScore?: number;
  isBelowAverage?: boolean;
  requiresJustification?: boolean;
}

// Status de validação de nota média
export interface AverageScoreValidation {
  isBelowAverage: boolean;
  requiresJustification: boolean;
  difference: number; // Diferença em relação à média
  // Nota comparada e a média (para o painel de justificativa); ausentes quando não há média/nota.
  finalScore?: number;
  averageScore?: number;
}
