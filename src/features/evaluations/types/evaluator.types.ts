/**
 * Aggregate maintained per evaluator per event.
 * Updated incrementally on the backend as evaluations are submitted.
 *
 * Mirrors a document in `evaluator_engagement_aggregates` collection:
 * {
 *   eventId, evaluatorId, evaluatorName,
 *   assignedCount, completedCount,
 *   updatedAt
 * }
 *
 * GET /events/:eventId/evaluators/engagement
 * returns an array of these per event.
 */
export interface EvaluatorEngagementRecord {
    evaluatorId: string;
    evaluatorName: string;
    assignedCount: number;   // total evaluations assigned to this evaluator
    completedCount: number;  // evaluations they have submitted
}

/**
 * Backend response for the evaluator engagement endpoint.
 */
export interface EvaluatorEngagementResponse {
    eventId: string;
    eventName: string;
    evaluators: EvaluatorEngagementRecord[];
}

/**
 * Derived on the frontend from EvaluatorEngagementRecord.
 * All math lives in the hook, not in the component.
 */
export interface EvaluatorEngagementChartRow {
    name: string;
    completed: number;
    assigned: number;
    completionRate: number; // 0–1
}

export interface EvaluatorInfo {
    id: string;
    name: string;
    avatarUrl?: string;
}