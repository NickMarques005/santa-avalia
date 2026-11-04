// Visão geral agregada das avaliações (`GET /evaluations/overview/{banner,stats,chart}`) — espelha o DTO do backend
// (`evaluationOverview.dto.ts`). É o agregado de TODOS os avaliadores dos eventos do usuário; quem não gerencia o
// evento entra só com as próprias avaliações (`scope: "mine"`).

export type OverviewPeriod = "7d" | "30d" | "semester" | "all";
export type OverviewScope = "all" | "mine";
export type OverviewAggregateScope = OverviewScope | "mixed";

// ── Banner ───────────────────────────────────────────────────────────────────

// `upcoming` = começa em até 3 dias; `in_progress` = em andamento; `ended` = terminou há até 3 dias.
export type OverviewBannerPhase = "upcoming" | "in_progress" | "ended";

export interface OverviewBannerSegments {
  completed: number;
  inProgress: number;
  // scheduled + available — ainda sem nenhuma resposta.
  notStarted: number;
  // no_show + not_evaluated.
  closedWithoutGrade: number;
}

export interface EvaluationOverviewBannerItem {
  eventId: string;
  slug: string;
  name: string;
  imageUrl: string | null;
  phase: OverviewBannerPhase;
  scope: OverviewScope;
  startsAt: string | null;
  endsAt: string | null;
  total: number;
  completedCount: number;
  pendingCount: number;
  segments: OverviewBannerSegments;
  progressPct: number;
  // Abertas com prazo em menos de 24h.
  atRiskCount: number;
  // null quando scope = "mine" — quantos avaliam é informação de gestão.
  activeEvaluatorsCount: number | null;
}

export interface EvaluationOverviewBannerResponse {
  items: EvaluationOverviewBannerItem[];
  generatedAt: string;
}

// ── Stats (KPIs) ─────────────────────────────────────────────────────────────

export interface OverviewSparkPoint {
  at: string;
  value: number | null;
}

export interface OverviewTrendKpi {
  value: number | null;
  previous: number | null;
  // value - previous (p.p. na taxa; pontos percentuais da nota na média).
  delta: number | null;
  spark: OverviewSparkPoint[];
}

export interface EvaluationOverviewStatsResponse {
  period: OverviewPeriod;
  range: { from: string; to: string };
  scope: OverviewAggregateScope;
  // 0–100.
  completionRate: OverviewTrendKpi;
  // 0–100 (finalPercentage) + desvio padrão; a tela mostra na escala 0–10.
  averageScore: OverviewTrendKpi & { stdDev: number | null; sampleSize: number };
  attention: { total: number; atRisk: number; overdue: number; outliers: number };
  // null quando o usuário não gerencia nenhum evento do recorte.
  coverage: { pct: number; assignmentsTotal: number; assignmentsWithoutEvaluator: number } | null;
  generatedAt: string;
}

// ── Chart ────────────────────────────────────────────────────────────────────

export interface OverviewActivityPoint {
  at: string;
  completed: number;
  cumulative: number;
}

export interface OverviewEventBar {
  eventId: string;
  name: string;
  completed: number;
  total: number;
}

export interface OverviewScoreBucket {
  from: number;
  to: number;
  count: number;
}

export type OverviewInsightSeverity = "critical" | "warning" | "info";

export interface OverviewInsight {
  id: string;
  code: "due_soon" | "overdue" | "without_evaluator" | "event_score_gap";
  severity: OverviewInsightSeverity;
  message: string;
  data: Record<string, string | number | null>;
}

export type OverviewGranularity = "day" | "week" | "month";

export interface EvaluationOverviewChartResponse {
  period: OverviewPeriod;
  range: { from: string; to: string };
  scope: OverviewAggregateScope;
  granularity: OverviewGranularity;
  activity: OverviewActivityPoint[];
  byEvent: OverviewEventBar[];
  scores: { average: number | null; buckets: OverviewScoreBucket[] };
  insights: OverviewInsight[];
  generatedAt: string;
}
