import type { HomeScoreDistribution } from "@/features/home/types/home-insights.types";
import type { ProjectsAboveAverageData } from "@/shared/types/features/scoring/score-distribution.types";

/** "Acima da média" = nota ≥ 5,0 (faixas 5–6, 7–8, 9–10) sobre os projetos com nota. */
export function getProjectsAboveAverage(doc: HomeScoreDistribution): ProjectsAboveAverageData {
  const aboveCount = doc.bucket_5_6 + doc.bucket_7_8 + doc.bucket_9_10;
  const totalCount = doc.bucket_0_4 + aboveCount;
  const percentage = totalCount > 0 ? Math.round((aboveCount / totalCount) * 100) : 0;
  return { aboveCount, totalCount, percentage };
}
