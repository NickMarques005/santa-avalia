import type { EvaluatorInfo } from "./evaluator.types";
import type { EvaluationStatus } from "../../../shared/types/evaluation/evaluation.types";
import type { FormThemeColor } from "@/shared/types/form/form-theme.types";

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
  finalGrade?: number | null; // null = avaliação sem nota (formulário sem nota)
  finalPercentage?: number | null; // escala-independente — base do tom da nota
  lockedAt?: string | null; // bloqueada manualmente pelo organizador
  scheduledAt?: string | null; // abertura da avaliação (status scheduled)
  startedAt?: string; // presente quando in_progress
  updatedAt: string;
  evaluator: EvaluatorInfo;
  // Avaliação descartada da consolidação pelo organizador — só a gestão enxerga.
  discarded?: boolean;
  // Iniciada depois do fim da sessão do vínculo (respondida com atraso).
  startedLate?: boolean;
  // Perguntas respondidas / total do formulário (a lista nunca carrega as respostas).
  answeredCount?: number;
  questionsTotal?: number;
  projectImageUrl?: string | null;
  formId?: string;
  formAssignmentId?: string;
  formThemeColor?: FormThemeColor | null; // cor de tema do formulário
  formSnapshotUrl?: string | null; // miniatura do formulário
  hasScoring?: boolean; // false = formulário só de coleta de respostas
}

// Item cru de `GET /evaluations/mine` e `GET /events/:id/evaluations` — a avaliação (sem respostas) + nomes resolvidos.
export interface EvaluationApiListItem {
  id: string;
  contextType: "event" | "presentation";
  eventId?: string | null;
  formId: string;
  projectId: string;
  formAssignmentId: string;
  evaluatorId: string;
  status: EvaluationStatus;
  scheduledAt?: string | null;
  lockedAt?: string | null;
  discarded?: boolean;
  startedLate?: boolean;
  discardedAt?: string | null;
  discardReason?: string | null;
  finalGrade?: number | null;
  finalPercentage?: number | null;
  gradeSource?: "calculated" | "manual" | null;
  submittedAt?: string | null; // envio; legadas sem o campo caem em updatedAt
  createdAt?: string;
  updatedAt?: string;
  projectName: string | null;
  projectImageUrl: string | null;
  evaluatorName: string | null;
  evaluatorAvatarUrl: string | null;
  // Avaliador externo (magic link): sem perfil/avatar — selo "Externo".
  isExternalEvaluator?: boolean;
  // Avaliou por convite com a própria conta (fora dos designados). Quem não é membro do evento continua pelo link.
  isInvitedEvaluator?: boolean;
  formTitle: string | null;
  formThemeColor?: FormThemeColor | null;
  formSnapshotUrl?: string | null;
  hasScoring?: boolean;
  eventName: string | null;
  eventEndAt: string | null;
  answeredCount: number;
  questionsTotal: number;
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
// progresso, mas carrega dados que só existem nesse estado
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
  /** Última alteração (autosave) — o card mostra "há X min". */
  lastActivityAt: string;
  progressPct: number;
  criteriaFilled: number;
  criteriaTotal: number;
  /** Só nas enviadas (fallback "recentes" do Home): nota final 0–10. */
  score?: number | null;
}