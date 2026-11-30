import { ResourceKind } from "./resource-overview.types";

// Período disponível no seletor da timeline de atividade — propositalmente
// mais curto que um TimelinePeriodKey genérico: um evento acadêmico não
// dura um semestre/ano, então "all" (todo o evento) é o teto real, não um
// recorte de calendário arbitrário.
export type ResourceActivityPeriodKey = "last7days" | "last30days" | "all";

// O verbo do que aconteceu com o recurso. Cobre os 5 tipos com um formato
// único — é isso que torna a timeline "universal" (diferente do card de
// Prontidão antigo, que só fazia sentido pra 2 dos 5 tipos).
export type ResourceActivityAction =
  | "created"
  | "published"
  | "updated"
  | "completed"
  | "generated";

export interface ResourceActivityEvent {
  id: string;
  kind: ResourceKind;
  action: ResourceActivityAction;
  resourceId: string;
  resourceName: string;
  actorName: string;
  actorAvatarUrl?: string;
  occurredAt: string; // ISO
}

// Um ponto do gráfico — todos os eventos que caíram naquele bucket de tempo
// (hora ou dia/semana, dependendo do período), já resolvidos pra plot.
export interface ResourceActivityChartPoint {
  label: string; // eixo X (ex: "12 mai")
  bucketStart: string; // ISO — início do bucket
  count: number;
  events: ResourceActivityEvent[];
}

export interface ResourceActivityTimelineResponse {
  period: ResourceActivityPeriodKey;
  records: ResourceActivityEvent[];
}