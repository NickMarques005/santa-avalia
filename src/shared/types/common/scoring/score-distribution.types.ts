/**
 * The global score distribution histogram document.
 *
 * Maintained as a single document in the `score_distribution` collection.
 * Updated incrementally on the backend whenever a project's average bucket changes.
 *
 * The backend normalizes all raw scores before bucketing:
 *   normalizedScore = (scoreObtained / maxScore) * 10
 *
 * Frontend never performs any math — it only reads and renders.
 *
 * Mirrors: GET /dashboard/score-distribution
 */
export interface ScoreDistributionDocument {
    bucket_0_4:  number;
    bucket_5_6:  number;
    bucket_7_8:  number;
    bucket_9_10: number;
    globalAverage: number;
    evaluatedProjectCount: number;
    totalProjectCount: number;
    updatedAt: string; // ISO 8601
}

/**
 * Chart-ready shape derived from ScoreDistributionDocument.
 * Transformation happens in the hook, not in the component.
 */
export interface ScoreDistributionChartPoint {
    range: string;
    projectCount: number;
}

/**
 * Derivado do ScoreDistributionDocument que já existe.
 * O backend não precisa de novo endpoint — o frontend calcula
 * a partir dos buckets já carregados pelo useScoreDistribution.
 *
 * "Acima da média" = nota normalizada >= 5.0
 * ou seja: bucket_5_6 + bucket_7_8 + bucket_9_10
 */
export interface ProjectsAboveAverageData {
    aboveCount: number;
    totalCount: number;
    percentage: number; // 0–100, arredondado
}