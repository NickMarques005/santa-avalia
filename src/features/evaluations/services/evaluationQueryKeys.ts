// Chaves do React Query das avaliações — um lugar só, para mutations/socket invalidarem sem string solta.
export const evaluationDetailKey = (evaluationId: string) => ["evaluations", evaluationId, "detail"] as const;

// Listas (minhas + gestão do evento): todas as chaves começam por estes prefixos.
export const MY_EVALUATIONS_KEY = ["evaluations", "mine"] as const;
export const myEvaluationsKey = (params?: Record<string, unknown>) =>
  params ? ([...MY_EVALUATIONS_KEY, params] as const) : MY_EVALUATIONS_KEY;

export const eventEvaluationsKey = (eventId: string, params?: Record<string, unknown>) =>
  params ? (["events", eventId, "evaluations", params] as const) : (["events", eventId, "evaluations"] as const);

export const openAssignmentsKey = (eventId: string) => ["events", eventId, "open-assignments"] as const;

export const consolidatedKey = (eventId: string, projectId: string, formAssignmentId: string, round?: number) =>
  ["events", eventId, "projects", projectId, "consolidated", formAssignmentId, round ?? "effective"] as const;

export const projectResultKey = (eventId: string, projectId: string) => ["events", eventId, "projects", projectId, "result"] as const;

export const eventResultsKey = (eventId: string) => ["events", eventId, "results"] as const;

// Visão geral agregada (banner, KPIs, gráfico) — invalidada junto das listas quando uma avaliação muda.
export const EVALUATIONS_OVERVIEW_KEY = ["evaluations", "overview"] as const;
export const evaluationsOverviewKey = (kind: "banner" | "stats" | "chart", period?: string) =>
  period ? ([...EVALUATIONS_OVERVIEW_KEY, kind, period] as const) : ([...EVALUATIONS_OVERVIEW_KEY, kind] as const);
