/**
 * Agregado por evento guardado em `event_score_aggregates`. O backend atualiza a cada mudança da média
 * normalizada de um projeto (nova avaliação → recalcula a média do projeto → atualiza soma/contagem do evento).
 *
 *   eventAverage = projectNormalizedScoreSum / evaluatedProjectCount
 *
 * `GET /dashboard/events/average-score?eventIds=evt-1,evt-2` devolve só os eventos pedidos.
 */
export interface EventAverageScoreAggregate {
    eventId: string;
    eventName: string;
    /** Soma das médias normalizadas dos projetos (escala 0–10). */
    projectNormalizedScoreSum: number;
    /** Number of projects that have at least one evaluation */
    evaluatedProjectCount: number;
    /** Total de projetos do evento, avaliados ou não. */
    totalProjectCount: number;
    updatedAt: string; // ISO 8601
}

/** Formato pronto para o gráfico, montado no hook; o componente só renderiza. */
export interface EventAverageScoreChartRow {
    eventId: string;    // id do evento
    name: string;       // shortened event name for x-axis
    average: number;    // rounded to 1 decimal, 0–10 scale
    evaluatedProjects: number;
    totalProjects: number;
}

export const MAX_COMPARABLE_EVENTS = 8;