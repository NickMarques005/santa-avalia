/**
 * A single score range bucket as returned by the backend.
 *
 * The backend normalizes all raw scores to a 0–10 scale before grouping:
 *   normalizedScore = (rawScore / maxScore) * 10
 *
 * This makes distribution comparable across events regardless of
 * their max score (10, 50, 100, 1000, etc.).
 */
export interface ProjectScoreBucket {
    /** Display range label, e.g. "0 – 4", "7 – 8" */
    range: string;
    /** Lower bound of the range (normalized, 0–10) */
    from: number;
    /** Upper bound of the range (normalized, 0–10) */
    to: number;
    /** Number of projects whose average normalized score falls in this range */
    projectCount: number;
}

/**
 * Backend response for the project score distribution endpoint.
 * e.g. GET /events/:eventId/projects/score-distribution
 */
export interface ProjectScoreDistributionResponse {
    eventId: string;
    totalProjects: number;
    buckets: ProjectScoreBucket[];
}