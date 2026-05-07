import { useMemo } from "react";
import { scoreDistributionMock } from "@/shared/mocks/evaluationInsightsMockData";
import { ProjectsAboveAverageData } from "@/shared/types/features/scoring/score-distribution.types";

/**
 * Calcula projetos acima da média a partir do score_distribution agregado.
 * Nenhum endpoint novo — reutiliza o documento já carregado.
 *
 * "Acima da média" = nota normalizada >= 5.0
 * Buckets considerados: 5–6, 7–8, 9–10
 *
 * Em produção, receber o ScoreDistributionDocument como parâmetro
 * se já estiver carregado pelo componente pai, evitando fetch duplo.
 */
export function useProjectsAboveAverage(): ProjectsAboveAverageData {
    return useMemo(() => {
        const doc = scoreDistributionMock;

        const aboveCount = doc.bucket_5_6 + doc.bucket_7_8 + doc.bucket_9_10;
        const totalCount = doc.bucket_0_4 + aboveCount;
        const percentage = totalCount > 0
            ? Math.round((aboveCount / totalCount) * 100)
            : 0;

        return { aboveCount, totalCount, percentage };
    }, []);
}