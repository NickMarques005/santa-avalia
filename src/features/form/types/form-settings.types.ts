// form-settings.types.ts

import { ReactNode } from "react";
import { ScoringMode } from "./form-scoring.types";
import { IconType } from "react-icons";

// ESTRUTURA DE CONFIGURAÇÕES DO FORMULÁRIO

export type SettingOptionControlType = "toggle" | "select" | "number" | "text" | "message" | "toggle-with-meta";

// Opção individual de configuração
export interface SettingOption {
  id: string;
  title: string;
  description: string;
  settingKey: string;
  defaultValue: boolean | string | number;
  icon?: IconType;

  /** Tipo de controle no UI */
  controlType?: SettingOptionControlType;

  /** Opções para select */
  selectOptions?: Array<{
    value: string | number;
    label: string;
    description?: string;
  }>;

  /** Mínimo/máximo para number inputs */
  min?: number;
  max?: number;
  step?: number;

  /** Label do campo meta (para toggle-with-meta) */
  metaLabel?: string;

  /** Key aninhado para o valor meta (para toggle-with-meta) */
  metaSettingKey?: string;

  /** Valor padrão do campo meta */
  metaDefaultValue?: number;

  /** Min/max/step para campo meta */
  metaMin?: number;
  metaMax?: number;
  metaStep?: number;

  /**
   * Teto dinâmico do campo meta: o valor de outra configuração (ex.: a média fica abaixo de
   * `evaluation.maxScore`). Quando definido, o meta segue as regras de `averageScoreRules.helper`.
   */
  metaMaxSettingKey?: string;

  /** Configurações que acompanham esta na mesma proporção quando ela muda (ex.: média ao trocar a escala). */
  rescaleSettingKeys?: string[];

  /** Condição para mostrar esta opção (dependência de outra) */
  showWhen?: {
    settingKey: string;
    value: any;
    /** Alternativas: a opção também aparece se QUALQUER destas condições valer (OU com a principal). */
    anyOf?: { settingKey: string; value: unknown }[];
  };
}

// Seção de configurações
export interface SettingSection {
  id: string;
  title: string;
  description?: string;
  icon?: IconType;
  options: SettingOption[];
}

// CONFIGURAÇÕES DE EXPERIÊNCIA

/**
 * Configurações de experiência do avaliador
 */
export interface FormExperienceSettings {
  showQuestionNumbers: boolean; // mostrar questões numeradas
  oneQuestionPerPage: boolean; // mostrar apenas uma questão por vez
  showSectionProgress: boolean; // mostrar barra de progresso
  autoSaveDraft: boolean; // salvar respostas automaticamente
  confirmBeforeSubmit: boolean; // solicitar confirmação antes de enviar
  shuffleQuestions: boolean; // embaralhar questões
}

// CONFIGURAÇÕES DE AVALIAÇÃO

/**
 * Configurações de avaliação e pontuação
 */
export interface FormEvaluationSettings {
  scoringMode: ScoringMode; // Define se haverá pontuação
  maxScore: number; // Nota máxima da escala (ex: 10, 100)
  // Opt-in do organizador: com `scoringMode: "none"`, o avaliador informa uma nota (0..maxScore) ao finalizar.
  // Só vale sem pontuação automática — com `enabled` a nota é calculada e a flag é ignorada.
  requireManualFinalGrade: boolean;

  setAverageScore: boolean; // Se define nota média de referência
  averageScore?: number; // Nota considerada média (se setAverageScore = true)
  requireJustificationBelowAverage: boolean; // Se exige justificativa para notas abaixo da média
  showWeightsToEvaluator: boolean; // Se mostra pesos das questões ao avaliador
  allowGeneralComment?: boolean; // Campo opcional de comentário geral ao concluir (ausente = ligado)
}

// CONFIGURAÇÕES DE SUBMISSÃO

/**
 * Modos de submissão
 */
export type SubmissionMode = "single" // Uma submissão, não pode editar depois
| "singleWithRevision" // Uma submissão, mas pode revisar até fim do evento
| "multiple"; // Múltiplas submissões (ex: reavaliações)

/**
 * Configurações de submissão
 */
export interface FormSubmissionSettings {
  mode: SubmissionMode;
  allowSubmissionAfterEvent: boolean; // Se permite enviar após evento terminar (não conta para nota)
  confirmationMessage?: string; // Mensagem exibida após submissão
}

// CONFIGURAÇÕES DE RELATÓRIOS

/**
 * Métodos de agregação de múltiplas avaliações
 */
export type AggregationMethod = "mean" // Média aritmética
| "median" // Mediana (ignora extremos)
| "trimmedMean" // Média aparada (remove 10% maior/menor)
| "weightedMean"; // Média ponderada (avaliadores podem ter pesos diferentes)

/**
 * Configurações de relatórios
 */
export interface FormReportsSettings {
  includeComments: boolean;
  aggregationMethod: AggregationMethod;
  showScoreBreakdownByCriteria: boolean;
  generateComparativeCharts: boolean;
}

// CONFIGURAÇÕES DE NOTIFICAÇÕES

/**
 * Canais de notificação
 */
export type NotificationChannel = "inApp" | "email" | "both";

/**
 * Configurações de notificações
 */
export interface FormNotificationsSettings {
  notifyOnSubmission: boolean;
  notifyOnBelowAverage: boolean; // Se notifica quando nota < média
  channel: NotificationChannel;
}

// CONFIGURAÇÕES DE VISIBILIDADE

/**
 * Quem pode ver o formulário além do dono.
 * - "private": só o dono acessa.
 * - "unlisted": qualquer pessoa com o link acessa em modo visualização, mas
 *   não aparece listado em "Todos".
 * - "public": acessa em modo visualização e aparece listado em "Todos".
 * Em todos os casos, editar continua restrito ao dono (RDN-3G).
 */
export type FormVisibility = "public" | "private" | "unlisted";

// CONFIGURAÇÕES COMPLETAS DO FORMULÁRIO

/**
 * Configurações completas do formulário
 */
export interface FormSettings {
  visibility: FormVisibility;
  experience: FormExperienceSettings;
  evaluation: FormEvaluationSettings;
  submission: FormSubmissionSettings;
  reports: FormReportsSettings;
  notifications: FormNotificationsSettings;
}

// VALORES PADRÃO

export const DEFAULT_FORM_SETTINGS: FormSettings = {
  visibility: "private",
  experience: {
    showQuestionNumbers: true,
    oneQuestionPerPage: false,
    showSectionProgress: true,
    autoSaveDraft: true,
    confirmBeforeSubmit: true,
    shuffleQuestions: false
  },
  evaluation: {
    scoringMode: "none",
    // Padrão: sem pontuação
    requireManualFinalGrade: false,
    maxScore: 10,
    // Escala padrão 0-10
    setAverageScore: false,
    averageScore: undefined,
    requireJustificationBelowAverage: false,
    showWeightsToEvaluator: true,
    allowGeneralComment: true
  },
  submission: {
    mode: "singleWithRevision",
    allowSubmissionAfterEvent: false,
    confirmationMessage: undefined
  },
  reports: {
    includeComments: true,
    aggregationMethod: "mean",
    showScoreBreakdownByCriteria: true,
    generateComparativeCharts: true
  },
  notifications: {
    notifyOnSubmission: true,
    notifyOnBelowAverage: false,
    channel: "inApp"
  }
};