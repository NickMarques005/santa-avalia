/** GET home/summary (espelha `domains/home/dtos/home.dto.ts` do back). */
export interface HomeCurrentEvent {
  id: string;
  slug: string;
  name: string;
  imageUrl: string | null;
  startAt: string | null;
  /** Fim vigente (já com prorrogação). */
  endsAt: string | null;
  locationLabel: string | null;
  /** Minhas avaliações ainda por fazer neste evento. */
  pendingEvaluations: number;
}

// Cada card resolve uma cascata no back; o front só mapeia `kind` → título/ícone/rótulo.
export type HomeEventsCardKind = "upcoming" | "live" | "drafts" | "participating";
export type HomeClosedCardKind = "semester" | "year" | "all";
export type HomeEvaluationsCardKind = "pending" | "scheduled" | "forms" | "clear";

export interface HomeStatCard<K extends string> {
  kind: K;
  count: number;
  /** Nome que acompanha (próximo evento, último encerrado, último formulário...). */
  detail: string | null;
}

export interface HomeSummary {
  stats: {
    events: HomeStatCard<HomeEventsCardKind>;
    closedEvents: HomeStatCard<HomeClosedCardKind>;
    evaluations: HomeStatCard<HomeEvaluationsCardKind>;
    completedEvaluations: number;
  };
  currentEvents: HomeCurrentEvent[];
}
