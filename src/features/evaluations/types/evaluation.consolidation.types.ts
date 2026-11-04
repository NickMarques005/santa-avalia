import type { EvaluationContextType } from "./evaluation.types";

// Contratos de leitura da consolidação (Fase 4b) — espelham `consolidation.dto.ts` do backend. Tudo é CALCULADO no
// servidor (a partir do `finalPercentage` das avaliações concluídas e não descartadas); o front só exibe.
export type ConsolidationMethod = "simpleMean" | "weightedMean";

export type EvaluationGradeMode = "calculated" | "manual" | "none";

// 1 avaliação concluída do vínculo/round — substitui a lista separada de avaliações + a lista de outliers.
export interface ConsolidatedEntry {
  evaluationId: string;
  evaluatorId: string;
  evaluatorName: string | null;
  // Nota na escala do formulário e em percentual (0–100); null = concluída sem nota (formulário sem nota).
  grade: number | null;
  percentage: number | null;
  // Desvio da média consolidada, em PONTOS da escala do formulário (não desvio-padrão).
  deviation: number | null;
  // Peso na média (1 na simples).
  weight: number;
  // |desvio| ≥ limite do evento (só sinaliza — descartar é decisão do organizador).
  outlier: boolean;
  discarded: boolean;
  discardReason: string | null;
  discardedAt: string | null;
  // Comentário geral que o avaliador deixou ao enviar.
  generalFeedback: string | null;
  submittedAt: string | null;
}

export interface ConsolidatedRound {
  round: number;
  // Concluídas (descartadas incluídas) e válidas (com nota e não descartadas) do round.
  completed: number;
  valid: number;
}

// GET /events/:eventId/projects/:projectId/form-assignments/:faId/consolidated[?round=]
export interface ConsolidatedResult {
  contextType: Extract<EvaluationContextType, "event">;
  formAssignmentId: string;
  formId: string;
  formTitle: string | null;
  projectId: string;
  // Round exibido e o que ENTRA no resultado do projeto (o último com avaliação válida).
  round: number;
  effectiveRound: number | null;
  countsForProject: boolean;
  rounds: ConsolidatedRound[];
  gradeMode: EvaluationGradeMode;
  maxScore: number;
  // Média consolidada na escala do formulário / em percentual — `null` sem avaliação válida (nunca 0).
  finalGrade: number | null;
  finalPercentage: number | null;
  // Configurado no evento / aplicado (ponderada sem pesos cadastrados cai na simples).
  method: ConsolidationMethod;
  effectiveMethod: ConsolidationMethod;
  weightsFallback: boolean;
  evaluationsConsidered: number;
  // Avaliadores do vínculo hoje (designados + quem se adicionou no modo aberto) — o "Y" de "X de Y".
  expectedEvaluators: number;
  evaluationsDiscarded: number;
  // Limite de outlier do evento em pontos; `null` = detecção desligada.
  outlierThresholdPoints: number | null;
  outliers: ConsolidatedEntry[];
  entries: ConsolidatedEntry[];
  // Concluídas sem nota: fora da média, mas listadas para a gestão ver quem avaliou.
  ungradedEntries: ConsolidatedEntry[];
  computedAt: string;
}

export type ProjectResultStatus = "provisional" | "final";

export interface ProjectResultFormScore {
  formAssignmentId: string;
  formId: string;
  formTitle: string | null;
  round: number;
  // Peso aplicado (0–100), renormalizado entre os formulários COM nota — soma 100.
  relativeWeight: number;
  maxScore: number;
  percentage: number;
  score: number;
  evaluationsCount: number;
  discardedCount: number;
  outlierEvaluationIds: string[];
}

// Revisão pós-encerramento (Fase 5): a nota mudou DEPOIS do resultado ser congelado (avaliação descartada/restaurada).
// `closingDisplayScore` = a nota do projeto ao encerrar (`null` = sem nota na época); só faz sentido com `revised`.
export interface ResultRevision {
  revised: boolean;
  revision: number;
  revisedAt: string | null;
  closingDisplayScore: number | null;
}

// GET /events/:eventId/projects/:projectId/result
export interface ProjectResult extends ResultRevision {
  projectId: string;
  projectName: string;
  status: ProjectResultStatus;
  method: ConsolidationMethod;
  finalPercentage: number | null;
  displayScore: number | null;
  displayMaxScore: number;
  evaluationsCount: number;
  // `null` = sem nota (fora do ranking). Empate = mesma posição (`tied`).
  rank: number | null;
  tied: boolean;
  rankedCount: number;
  perFormScores: ProjectResultFormScore[];
  computedAt: string | null;
}

// O que o AVALIADOR recebe do resultado do projeto (evaluation.resultsVisibleToEvaluators): sem pesos, descartes,
// outliers nem revisão — isso é da organização.
export type EvaluatorProjectResult = Omit<ProjectResult, keyof ResultRevision | "perFormScores"> & {
  perFormScores: Omit<ProjectResultFormScore, "relativeWeight" | "discardedCount" | "outlierEvaluationIds">[];
};

export interface EventResultItem extends ResultRevision {
  projectId: string;
  projectName: string;
  projectImage: string | null;
  rank: number | null;
  tied: boolean;
  finalPercentage: number | null;
  displayScore: number | null;
  displayMaxScore: number;
  evaluationsCount: number;
  // Formulários que produziram nota para o projeto.
  formsCount: number;
  computedAt: string | null;
}

// GET /events/:eventId/results — ranking do evento (`final` só com o evento encerrado).
export interface EventResults {
  eventId: string;
  status: ProjectResultStatus;
  // Quando o resultado foi congelado no encerramento; `null` = ainda não (em andamento ou encerrado antes da Fase 5).
  frozenAt: string | null;
  // Quando o organizador liberou os resultados ao público/participantes (Fase 6); `null` = não publicados.
  resultsPublishedAt: string | null;
  method: ConsolidationMethod;
  summary: { totalProjects: number; rankedCount: number; unrankedCount: number; revisedCount: number };
  items: EventResultItem[];
}
