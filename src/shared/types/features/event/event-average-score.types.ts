/**
 * Aggregate maintained per event in `event_score_aggregates`.
 *
 * The backend updates this document whenever a project's normalized average changes:
 *   - on new evaluation: recalculate project average → update event sum/count
 *
 * Stored fields allow recomputing the event average at any time:
 *   eventAverage = projectNormalizedScoreSum / evaluatedProjectCount
 *
 * GET /dashboard/events/average-score?eventIds=evt-1,evt-2
 * returns EventAverageScoreAggregate[] for the requested events only.
 */
export interface EventAverageScoreAggregate {
    eventId: string;
    eventName: string;
    /** Sum of all project normalized averages (0–10 scale) in this event */
    projectNormalizedScoreSum: number;
    /** Number of projects that have at least one evaluation */
    evaluatedProjectCount: number;
    /** Total projects in the event (including unevaluated) */
    totalProjectCount: number;
    updatedAt: string; // ISO 8601
}

/**
 * Chart-ready shape derived in the hook.
 * The component only renders — no math.
 */
export interface EventAverageScoreChartRow {
    eventId: string;    // id do evento
    name: string;       // shortened event name for x-axis
    average: number;    // rounded to 1 decimal, 0–10 scale
    evaluatedProjects: number;
    totalProjects: number;
}

export const MAX_COMPARABLE_EVENTS = 8;