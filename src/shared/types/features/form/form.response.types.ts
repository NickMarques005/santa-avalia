// form-response.types.ts
import { FormSection } from "@/shared/types/features/form/form.types";
import { FormSettings } from "./form-settings.types";
import { FormContent } from "./form-content.types";
import { RubricResponseData } from "./form-scoring-response.types";

// =================================
// RESPONSE VALUE TYPES (DADOS DO USUÁRIO)
// =================================

/**
 * Valor de resposta de uma questão
 * APENAS dados fornecidos pelo usuário (input direto)
 */
export type QuestionResponseValue =
  | string
  | number
  | boolean
  | string[]
  | Record<string, string>
  | Record<string, string[]>
  | null
  | undefined;

/**
 * Respostas do formulário (questionId → valor do usuário)
 */
export type FormResponses = Record<string, QuestionResponseValue>;

/**
 * Helper para extrair texto de uma resposta (para display)
 */
export function getResponseDisplayValue(value: QuestionResponseValue): string {
  if (value === null || value === undefined) return "";

  if (Array.isArray(value)) {
    return value.join(", ");
  }

  return String(value);
}

// =================================
// SCORING DATA TYPES (METADADOS DE AVALIAÇÃO)
// =================================

/**
 * Dados de scoring/rubrica para UMA questão
 * Separado das respostas do usuário
 */
export interface QuestionScoringData {
  questionId: string;

  // Rubrica selecionada (se manual)
  rubric?: RubricResponseData;

  // Pontuação manual direta (se não usar rubrica)
  manualScore?: {
    points: number;
    justification?: string;
  };
}

/**
 * Dados de scoring do formulário completo
 * questionId → dados de scoring
 */
export type FormScoringData = Record<string, QuestionScoringData>;

// =================================
// SUBMIT RESPONSE DATA
// =================================

/**
 * Resposta completa de uma questão para submit
 * Combina valor do usuário + dados de scoring
 */
export interface QuestionSubmitData {
  questionId: string;
  value: QuestionResponseValue;
  scoringData?: QuestionScoringData;
}

/**
 * Dados completos para submit do formulário
 */
export interface FormSubmitData {
  formId: string;
  responses: FormResponses;
  scoringData?: FormScoringData;
  submittedAt: string;
}

// =================================
// RESPONSES & FEATURES
// =================================

/**
 * Configurações de funcionalidades do formulário de resposta
 * Extraídas de FormSettings.experience
 */
export interface ResponseFormFeatures {
  showQuestionNumbers: boolean;
  oneQuestionPerPage: boolean;
  showSectionProgress: boolean;
  autoSaveDraft: boolean;
  confirmBeforeSubmit: boolean;
  shuffleQuestions: boolean;
}

/**
 * Extrai features de ResponseForm de um FormSettings
 */
export function extractResponseFormFeatures(
  settings?: FormSettings,
): ResponseFormFeatures {
  return {
    showQuestionNumbers: settings?.experience.showQuestionNumbers ?? true,
    oneQuestionPerPage: settings?.experience.oneQuestionPerPage ?? false,
    showSectionProgress: settings?.experience.showSectionProgress ?? true,
    autoSaveDraft: settings?.experience.autoSaveDraft ?? true,
    confirmBeforeSubmit: settings?.experience.confirmBeforeSubmit ?? true,
    shuffleQuestions: settings?.experience.shuffleQuestions ?? false,
  };
}

// =================================
// NAVIGATION TYPES
// =================================

/**
 * Modos de navegação disponíveis
 */
export type ResponseFormNavigationMode = "section" | "pagination";

/**
 * Informação de uma página no modo questão (pagination)
 */
export interface QuestionPageInfo {
  sectionId: string;
  sectionTitle?: string;
  sectionDescription?: string;
  sectionIndex: number;
  content: FormContent;
  questionIndexInSection: number;
  globalQuestionIndex: number;
}

/**
 * Configuração base de navegação (campos comuns)
 */
interface BaseNavigationConfig {
  enabled: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  isLastPage: boolean;
  progress: number;
  onBack: () => void;
  onForward: () => void;
}

/**
 * Configuração de navegação por seções
 * Uma seção completa por página
 */
export interface SectionNavigationConfig extends BaseNavigationConfig {
  currentSectionIndex: number;
  totalSections: number;
  currentSection: FormSection | null;
}

/**
 * Configuração de navegação por questões (quiz-style)
 * Uma questão por página
 */
export interface QuestionNavigationConfig extends BaseNavigationConfig {
  currentQuestionIndex: number;
  currentSectionIndex: number;
  totalQuestions: number;
  totalSections: number;
  currentQuestionPage: QuestionPageInfo | null;
}

// =================================
// QUESTION NUMBERING
// =================================

/**
 * Configuração de numeração de questões
 */
export interface QuestionNumberingConfig {
  enabled: boolean;
  getQuestionNumber: (sectionId: string, questionId: string) => number | null;
}

// =================================
// AUTO-SAVE
// =================================

/**
 * Status do auto-save
 */
export type AutoSaveStatus = "idle" | "saving" | "saved" | "error";

/**
 * Configuração de auto-save
 */
export interface AutoSaveConfig {
  enabled: boolean;
  status: AutoSaveStatus;
  lastSavedAt: string | null;
}

// =================================
// PROVIDER PROPS
// =================================

/**
 * Props base que todos os providers de response form recebem
 */
export interface ResponseFormProviderBaseProps {
  sections: FormSection[];
  features: ResponseFormFeatures;
  children: React.ReactNode;
}

// =================================
// CONFIGURAÇÃO DE RUBRICAS
// =================================

/**
 * Resposta de rubrica em uma questão
 */
export interface RubricResponse {
  questionId: string;
  selectedLevelId: string;
  points: number;
  justification?: string;
}

/**
 * Resposta de questão individual com pontuação
 */
export interface QuestionResponse {
  questionId: string;
  value: unknown;

  // Para questões com rubrica
  rubricResponse?: RubricResponse;

  // Para pontuação manual (questões abertas)
  manualScore?: {
    points: number;
    justification?: string;
  };

  // Pontuação automática calculada (para tipos auto)
  autoScore?: number;
}

/**
 * Resultado de avaliação completa
 */
export interface EvaluationResult {
  formId: string;
  projectId: string;
  evaluatorId: string;
  submittedAt: string;

  // Pontuações
  rawScore: number; // Soma bruta dos pontos
  finalScore: number; // Normalizado para escala do formulário
  totalWeight: number; // Soma dos pesos considerados

  // Respostas detalhadas
  responses: QuestionResponse[];

  // Metadados
  generalComment?: string;
  isDraft: boolean;
  isLate?: boolean;
  latePenalty?: number;

  // Breakdown por seção (calculado)
  scoreBreakdown?: {
    sectionId: string;
    sectionScore: number;
    maxSectionScore: number;
  }[];
}

/**
 * Resultado consolidado de múltiplas avaliações
 */
export interface ConsolidatedResult {
  projectId: string;
  evaluations: EvaluationResult[];
  consolidatedScore: number;
  aggregationMethod: string; // "mean" | "median" | etc
  standardDeviation: number;
  hasOutliers: boolean;
  outlierEvaluationIds?: string[];
}
