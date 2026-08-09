import { TimelinePeriodKey } from "@/shared/types/features/period/period.types";

/**
 * A single evaluation submission record as returned by the backend.
 * The backend returns raw records — grouping and labeling is done on the frontend.
 */
export interface SubmissionRecord {
  id: string;
  submittedAt: string; // ISO 8601 — e.g. "2024-11-14T14:32:00.000Z"
}

/**
 * Raw backend response for a submission timeline query.
 * The backend filters by period range and returns the matching records.
 */
export interface SubmissionTimelineResponse {
  period: TimelinePeriodKey;
  records: SubmissionRecord[];
}

/**
 * A single aggregated data point ready for the chart.
 * Derived from SubmissionRecord[] on the frontend.
 */
export interface SubmissionChartPoint {
  label: string;
  submissions: number;
}
