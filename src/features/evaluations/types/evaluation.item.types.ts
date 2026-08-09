import type { EvaluatorInfo } from "./evaluator.types";
import type { EvaluationStatus } from "./evaluation.types";

// Item de avaliação de modo geral — usado em qualquer lista/grid/card que
// precise exibir uma avaliação sem carregar o peso de Evaluation completo
export interface BaseEvaluationItem {
  id: string;
  title: string;
  eventId: string;
  eventName: string;
  eventEndDate?: string; // base pro cálculo de prazo (fim do evento)
  projectId: string;
  projectName: string;
  status: EvaluationStatus;
  finalGrade?: number;
  startedAt?: string; // presente quando in_progress/paused
  updatedAt: string;
  evaluator: EvaluatorInfo;
}

export interface EvaluatorRankingItem {
  id: string;
  name: string;
  avatar?: string;
  completedEvaluations: number;
  totalAssigned: number;
  avgScore: number; // média das notas que este avaliador deu
}

// Recorte específico de sessão ativa — nasce de um BaseEvaluationItem em
// progresso/pausado, mas carrega dados que só existem nesse estado
// (percentual preenchido, contagem de critérios).
export interface ActiveEvaluationItem {
  id: string;
  evaluatorName: string;
  evaluatorAvatar?: string;
  eventId: string;
  eventName: string;
  projectId: string;
  projectName: string;
  projectImage?: string;
  startedAt: string;
  progressPct: number;
  criteriaFilled: number;
  criteriaTotal: number;
}